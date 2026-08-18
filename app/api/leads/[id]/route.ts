import { NextResponse } from "next/server";
import { Prisma, LeadStatus, Channel } from "@/app/generated/prisma/client";
import { prisma } from "@/lib/prisma";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  const { id } = await params;
  const lead = await prisma.lead.findUnique({
    where: { id },
    include: { messages: { orderBy: { sentAt: "desc" }, take: 20 } },
  });
  if (!lead) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json(lead);
}

const EDITABLE_FIELDS = [
  "notes",
  "status",
  "outreachChannel",
  "phone",
  "whatsappNumber",
  "instagramHandle",
] as const;

export async function PATCH(request: Request, { params }: Context) {
  const { id } = await params;
  const body = (await request.json()) as Record<string, unknown>;

  if ("stage" in body) {
    return NextResponse.json(
      { error: "invalid_field", message: "Use POST /api/leads/[id]/advance to change stage." },
      { status: 400 },
    );
  }

  if (body.status !== undefined && !Object.values(LeadStatus).includes(body.status as LeadStatus)) {
    return NextResponse.json({ error: "invalid_status" }, { status: 400 });
  }
  if (
    body.outreachChannel !== undefined &&
    body.outreachChannel !== null &&
    !Object.values(Channel).includes(body.outreachChannel as Channel)
  ) {
    return NextResponse.json({ error: "invalid_channel" }, { status: 400 });
  }

  const data: Record<string, unknown> = {};
  for (const key of EDITABLE_FIELDS) {
    if (key in body) data[key] = body[key];
  }

  if (Object.keys(data).length === 0) {
    return NextResponse.json({ error: "no_fields" }, { status: 400 });
  }

  try {
    const lead = await prisma.lead.update({ where: { id }, data });
    return NextResponse.json(lead);
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
      return NextResponse.json({ error: "not_found" }, { status: 404 });
    }
    throw err;
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  const { id } = await params;
  try {
    await prisma.lead.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
      return NextResponse.json({ error: "not_found" }, { status: 404 });
    }
    throw err;
  }
}
