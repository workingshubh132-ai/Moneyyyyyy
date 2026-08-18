import type { Lead } from "@/app/generated/prisma/client";
import { Badge, InfoRow, Panel, SectionLabel } from "@/components/pipeline/ui";

export function QualifyPanel({ lead }: { lead: Lead }) {
  return (
    <Panel>
      <SectionLabel>Qualification signal</SectionLabel>
      {lead.hasWebsite ? (
        <Badge tone="warn">Already has a website — lower priority</Badge>
      ) : (
        <Badge tone="good">No existing website — strong candidate</Badge>
      )}
      <div className="mt-3">
        <InfoRow label="Category" value={lead.category} />
        <InfoRow label="Address" value={lead.address ?? "—"} />
        {lead.websiteUri && <InfoRow label="Existing site" value={lead.websiteUri} />}
      </div>
    </Panel>
  );
}
