import type { Lead } from "@/app/generated/prisma/client";
import { Badge, Panel, SectionLabel } from "@/components/pipeline/ui";

type DemoCopy = { headline: string; tagline: string };

export function BuildPanel({ lead }: { lead: Lead }) {
  const copy = lead.demoCopy as DemoCopy | null;

  return (
    <Panel>
      <SectionLabel>Demo site</SectionLabel>
      {lead.demoSiteUrl && copy ? (
        <div className="flex flex-col gap-1">
          <Badge tone="good">Generated</Badge>
          <p className="mt-2 text-sm font-medium text-zinc-900 dark:text-zinc-50">{copy.headline}</p>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{copy.tagline}</p>
        </div>
      ) : (
        <Badge tone="neutral">Not generated yet</Badge>
      )}
    </Panel>
  );
}
