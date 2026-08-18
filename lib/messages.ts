import { prisma } from "@/lib/prisma";
import {
  Channel,
  MessageDirection,
  DeliveryStatus,
  LeadStatus,
  Prisma,
} from "@/app/generated/prisma/client";

type RecordMessageInput = {
  leadId: string;
  channel: Channel;
  direction: MessageDirection;
  subject?: string | null;
  body: string;
  isFollowup?: boolean;
};

export async function recordMessage(input: RecordMessageInput) {
  const lead = await prisma.lead.findUnique({ where: { id: input.leadId } });
  if (!lead) return null;

  const now = new Date();
  const message = await prisma.message.create({
    data: {
      leadId: input.leadId,
      channel: input.channel,
      direction: input.direction,
      subject: input.subject ?? null,
      body: input.body,
      sentAt: now,
      deliveryStatus:
        input.direction === MessageDirection.outbound ? DeliveryStatus.delivered : DeliveryStatus.read,
    },
  });

  const leadUpdate: Prisma.LeadUpdateInput = { lastContactedAt: now };
  if (input.direction === MessageDirection.outbound) {
    leadUpdate.outreachChannel = input.channel;
    leadUpdate.outreachSentAt = now;
    if (input.isFollowup) leadUpdate.followupCount = { increment: 1 };
    if (lead.status === LeadStatus.new) leadUpdate.status = LeadStatus.contacted;
  } else if (lead.status === LeadStatus.contacted) {
    leadUpdate.status = LeadStatus.replied;
  }

  const updatedLead = await prisma.lead.update({ where: { id: input.leadId }, data: leadUpdate });
  return { message, lead: updatedLead };
}
