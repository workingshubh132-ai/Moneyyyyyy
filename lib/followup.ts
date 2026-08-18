import { prisma } from "@/lib/prisma";
import { Stage, LeadStatus, MessageDirection } from "@/app/generated/prisma/enums";
import { recordMessage } from "@/lib/messages";
import { renderFollowupMessage } from "@/lib/messageTemplates";

const FOLLOWUP_DELAY_MS = 5 * 24 * 60 * 60 * 1000;

export type FollowupSweepResult = {
  checked: number;
  sent: Array<{ leadId: string; businessName: string }>;
};

/**
 * Sends exactly one lighter-tone follow-up per lead, 5 days after the
 * original outreach pitch, if there's still been no reply. Pure logic --
 * reused by the cron route and safe to call directly (e.g. from a test).
 */
export async function runFollowupSweep(now: Date = new Date()): Promise<FollowupSweepResult> {
  const cutoff = new Date(now.getTime() - FOLLOWUP_DELAY_MS);

  const candidates = await prisma.lead.findMany({
    where: {
      stage: Stage.outreach,
      status: LeadStatus.contacted,
      followupCount: 0,
      outreachChannel: { not: null },
      outreachSentAt: { lte: cutoff },
    },
  });

  const sent: FollowupSweepResult["sent"] = [];

  for (const lead of candidates) {
    if (!lead.outreachChannel) continue;

    const template = renderFollowupMessage(lead);
    await recordMessage({
      leadId: lead.id,
      channel: lead.outreachChannel,
      direction: MessageDirection.outbound,
      subject: template.subject,
      body: template.body,
      isFollowup: true,
    });
    sent.push({ leadId: lead.id, businessName: lead.businessName });
  }

  return { checked: candidates.length, sent };
}
