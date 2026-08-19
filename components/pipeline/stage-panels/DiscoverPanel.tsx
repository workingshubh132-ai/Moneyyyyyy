import type { Lead } from "@/app/generated/prisma/client";
import { Badge, InfoRow, Panel, SectionLabel } from "@/components/pipeline/ui";

export function DiscoverPanel({ lead }: { lead: Lead }) {
  return (
    <Panel>
      <SectionLabel>Found via OpenStreetMap</SectionLabel>
      <InfoRow label="Category" value={lead.category} />
      <InfoRow label="Address" value={lead.address ?? "—"} />
      <InfoRow label="Phone" value={lead.phone ?? "—"} />
      <InfoRow
        label="Website"
        value={lead.hasWebsite ? <Badge tone="warn">Has a site</Badge> : <Badge tone="good">No site found</Badge>}
      />
    </Panel>
  );
}
