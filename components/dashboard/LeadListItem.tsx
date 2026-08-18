import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Lead } from "@/app/generated/prisma/client";
import { STAGE_CONFIG } from "@/lib/stages";

export function LeadListItem({ lead }: { lead: Lead }) {
  return (
    <Link
      href={`/leads/${lead.id}`}
      className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
    >
      <div className="min-w-0">
        <p className="truncate text-base font-semibold text-zinc-900 dark:text-zinc-50">
          {lead.businessName}
        </p>
        <p className="truncate text-sm text-zinc-500 dark:text-zinc-400">{lead.category}</p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
          {STAGE_CONFIG[lead.stage].label}
        </span>
        <ChevronRight className="h-4 w-4 text-zinc-300 dark:text-zinc-600" />
      </div>
    </Link>
  );
}
