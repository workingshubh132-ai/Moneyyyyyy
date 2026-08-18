import Link from "next/link";
import { ExternalLink } from "lucide-react";
import type { Lead } from "@/app/generated/prisma/client";
import { Panel, SectionLabel } from "@/components/pipeline/ui";

type DemoCopy = {
  headline: string;
  tagline: string;
  about: string;
  services: string[];
  cta: string;
};

export function ReviewPanel({ lead }: { lead: Lead }) {
  const copy = lead.demoCopy as DemoCopy | null;

  if (!copy || !lead.demoSiteUrl) {
    return (
      <Panel>
        <p className="text-sm text-zinc-400 dark:text-zinc-500">
          No demo to review yet — generate one on the Build stage first.
        </p>
      </Panel>
    );
  }

  return (
    <Panel>
      <SectionLabel>QA the generated demo</SectionLabel>
      <div className="flex flex-col gap-2 text-sm">
        <p className="font-semibold text-zinc-900 dark:text-zinc-50">{copy.headline}</p>
        <p className="text-zinc-500 dark:text-zinc-400">{copy.tagline}</p>
        <p className="text-zinc-700 dark:text-zinc-300">{copy.about}</p>
        <ul className="list-inside list-disc text-zinc-600 dark:text-zinc-400">
          {copy.services.map((service) => (
            <li key={service}>{service}</li>
          ))}
        </ul>
        <Link
          href={lead.demoSiteUrl}
          target="_blank"
          className="mt-2 inline-flex w-fit items-center gap-1 text-sm font-medium text-zinc-900 underline underline-offset-2 dark:text-zinc-50"
        >
          Open full preview <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>
    </Panel>
  );
}
