import { NextResponse } from "next/server";
import { Prisma, Stage, LeadStatus } from "@/app/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { getNextStage } from "@/lib/stages";

type Context = { params: Promise<{ id: string }> };

export async function POST(_request: Request, { params }: Context) {
  const { id } = await params;

  const lead = await prisma.lead.findUnique({ where: { id } });
  if (!lead) return NextResponse.json({ error: "not_found" }, { status: 404 });

  const nextStage = getNextStage(lead.stage);
  if (!nextStage) {
    return NextResponse.json(
      { error: "terminal_stage", message: "Launch is the final stage — there's nowhere further to advance." },
      { status: 400 },
    );
  }

  if (nextStage === Stage.review && !(lead.demoSiteUrl && lead.demoCopy)) {
    return NextResponse.json(
      { error: "demo_not_generated", message: "Generate a demo on the Build stage before advancing to Review." },
      { status: 400 },
    );
  }

  const data: Prisma.LeadUpdateInput = { stage: nextStage };
  if (nextStage === Stage.launch) {
    data.status = LeadStatus.converted;
  }

  const updated = await prisma.lead.update({ where: { id }, data });
  return NextResponse.json(updated);
}
