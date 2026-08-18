import type { Lead } from "@/app/generated/prisma/client";
import { Badge, Panel, SectionLabel } from "@/components/pipeline/ui";
import { GenerateDemoButton } from "@/components/pipeline/GenerateDemoButton";

type DemoCopy = { headline: string; tagline: string };

export function BuildPanel({ lead, canGenerate }: { lead: Lead; canGenerate: boolean }) {
  const copy = lead.demoCopy as DemoCopy | null;
  const hasDemo = Boolean(lead.demoSiteUrl && copy);

  return (
    <Panel>
      <SectionLabel>Demo site</SectionLabel>
      {hasDemo && copy ? (
        <div className="flex flex-col gap-1">
          <Badge tone="good">Generated</Badge>
          <p className="mt-2 text-sm font-medium text-zinc-900 dark:text-zinc-50">{copy.headline}</p>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{copy.tagline}</p>
        </div>
      ) : (
        <Badge tone="neutral">Not generated yet</Badge>
      )}
      {canGenerate && (
        <div className="mt-3">
          <GenerateDemoButton leadId={lead.id} hasDemo={hasDemo} />
        </div>
      )}
    </Panel>
  );
}
