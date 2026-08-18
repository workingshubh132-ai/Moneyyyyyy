import { NextResponse } from "next/server";
import { Stage } from "@/app/generated/prisma/enums";
import { prisma } from "@/lib/prisma";
import { isPlacesConfigured } from "@/lib/env";
import { searchPlaces, PlacesNotConfiguredError } from "@/lib/places";
import { ensureUniqueSlug } from "@/lib/slug";

export async function POST(request: Request) {
  if (!isPlacesConfigured()) {
    return NextResponse.json(
      { error: "not_configured", message: "GOOGLE_PLACES_API_KEY is not configured." },
      { status: 400 },
    );
  }

  const payload = (await request.json()) as { query?: string };
  const query = payload.query?.trim();
  if (!query) {
    return NextResponse.json({ error: "query_required" }, { status: 400 });
  }

  let results;
  try {
    results = await searchPlaces(query);
  } catch (err) {
    if (err instanceof PlacesNotConfiguredError) {
      return NextResponse.json({ error: "not_configured", message: err.message }, { status: 400 });
    }
    return NextResponse.json(
      { error: "search_failed", message: err instanceof Error ? err.message : "Search failed." },
      { status: 502 },
    );
  }

  const placeIds = results.map((r) => r.placeId);
  const existing = await prisma.lead.findMany({
    where: { googlePlaceId: { in: placeIds } },
    select: { googlePlaceId: true },
  });
  const existingIds = new Set(existing.map((l) => l.googlePlaceId));

  const toCreate = results.filter((r) => !existingIds.has(r.placeId));

  const created = [];
  for (const result of toCreate) {
    const slug = await ensureUniqueSlug(result.businessName, async (candidate) => {
      const found = await prisma.lead.findUnique({ where: { slug: candidate } });
      return Boolean(found);
    });

    const lead = await prisma.lead.create({
      data: {
        businessName: result.businessName,
        slug,
        category: result.category,
        phone: result.phone,
        address: result.address,
        googlePlaceId: result.placeId,
        hasWebsite: result.hasWebsite,
        websiteUri: result.websiteUri,
        stage: Stage.discover,
      },
    });
    created.push(lead);
  }

  return NextResponse.json({
    created,
    skippedCount: results.length - toCreate.length,
    totalFound: results.length,
  });
}
