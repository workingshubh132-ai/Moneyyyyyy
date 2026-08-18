import { LeadStatus } from "@/app/generated/prisma/client";
import type { Lead } from "@/app/generated/prisma/client";
import { Badge, InfoRow, Panel, SectionLabel } from "@/components/pipeline/ui";

export function LaunchPanel({ lead }: { lead: Lead }) {
  return (
    <Panel>
      <SectionLabel>Deal status</SectionLabel>
      {lead.status === LeadStatus.converted ? (
        <Badge tone="good">Converted — live</Badge>
      ) : lead.status === LeadStatus.dead ? (
        <Badge tone="warn">Dead</Badge>
      ) : (
        <Badge tone="neutral">{lead.status}</Badge>
      )}
      <div className="mt-3">
        <InfoRow label="Follow-ups sent" value={lead.followupCount} />
        <InfoRow
          label="Last contacted"
          value={lead.lastContactedAt ? new Date(lead.lastContactedAt).toLocaleDateString() : "—"}
        />
      </div>
    </Panel>
  );
}
