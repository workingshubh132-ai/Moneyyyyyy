import { NextResponse } from "next/server";
import { Stage } from "@/app/generated/prisma/enums";
import { prisma } from "@/lib/prisma";
import { OSM_CATEGORIES, type OsmCategoryKey } from "@/lib/osmCategories";
import { searchOsmBusinesses, GeocodeNotFoundError, OsmSearchError } from "@/lib/osm";
import { ensureUniqueSlug } from "@/lib/slug";

function isOsmCategoryKey(value: unknown): value is OsmCategoryKey {
  return typeof value === "string" && value in OSM_CATEGORIES;
}

export async function POST(request: Request) {
  const payload = (await request.json()) as { category?: string; location?: string };
  const category = payload.category;
  const location = payload.location?.trim();

  if (!category) {
    return NextResponse.json({ error: "category_required" }, { status: 400 });
  }
  if (!isOsmCategoryKey(category)) {
    return NextResponse.json({ error: "invalid_category" }, { status: 400 });
  }
  if (!location) {
    return NextResponse.json({ error: "location_required" }, { status: 400 });
  }

  let results;
  try {
    results = await searchOsmBusinesses(category, location);
  } catch (err) {
    if (err instanceof GeocodeNotFoundError) {
      return NextResponse.json({ error: "geocode_not_found", message: err.message }, { status: 422 });
    }
    if (err instanceof OsmSearchError) {
      return NextResponse.json({ error: "search_failed", message: err.message }, { status: 502 });
    }
    return NextResponse.json(
      { error: "search_failed", message: err instanceof Error ? err.message : "Search failed." },
      { status: 502 },
    );
  }

  const externalIds = results.map((r) => r.externalId);
  const existing = await prisma.lead.findMany({
    where: { externalId: { in: externalIds } },
    select: { externalId: true },
  });
  const existingIds = new Set(existing.map((l) => l.externalId));

  const toCreate = results.filter((r) => !existingIds.has(r.externalId));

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
        externalId: result.externalId,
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
