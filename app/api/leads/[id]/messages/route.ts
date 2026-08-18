import { NextResponse } from "next/server";
import { Channel, MessageDirection } from "@/app/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { recordMessage } from "@/lib/messages";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  const { id } = await params;
  const messages = await prisma.message.findMany({
    where: { leadId: id },
    orderBy: { sentAt: "asc" },
  });
  return NextResponse.json(messages);
}

export async function POST(request: Request, { params }: Context) {
  const { id } = await params;
  const payload = (await request.json()) as Record<string, unknown>;

  const channel = payload.channel as Channel;
  if (!Object.values(Channel).includes(channel)) {
    return NextResponse.json({ error: "invalid_channel" }, { status: 400 });
  }

  const direction = (payload.direction as MessageDirection) ?? MessageDirection.outbound;
  if (!Object.values(MessageDirection).includes(direction)) {
    return NextResponse.json({ error: "invalid_direction" }, { status: 400 });
  }

  const body = payload.body;
  if (typeof body !== "string" || body.trim() === "") {
    return NextResponse.json({ error: "body_required" }, { status: 400 });
  }

  const subject = typeof payload.subject === "string" ? payload.subject : null;

  const result = await recordMessage({ leadId: id, channel, direction, subject, body });
  if (!result) return NextResponse.json({ error: "not_found" }, { status: 404 });

  return NextResponse.json(result, { status: 201 });
}
