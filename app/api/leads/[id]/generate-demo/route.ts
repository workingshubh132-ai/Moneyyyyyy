import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { buildDemoSite } from "@/lib/demoGenerator";

type Context = { params: Promise<{ id: string }> };

export async function POST(_request: Request, { params }: Context) {
  const { id } = await params;

  const lead = await prisma.lead.findUnique({ where: { id } });
  if (!lead) return NextResponse.json({ error: "not_found" }, { status: 404 });

  const site = await buildDemoSite(lead);

  const updated = await prisma.lead.update({
    where: { id },
    data: {
      demoCopy: site.demoCopy,
      photoUrls: site.photoUrls,
      demoSiteUrl: site.demoSiteUrl,
    },
  });

  return NextResponse.json(updated);
}
