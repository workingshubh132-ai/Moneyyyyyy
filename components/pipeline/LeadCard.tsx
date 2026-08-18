import Link from "next/link";
import { ExternalLink, Globe } from "lucide-react";
import type { Lead } from "@/app/generated/prisma/client";

export function LeadCard({ lead }: { lead: Pick<Lead, "businessName" | "category" | "demoSiteUrl"> }) {
  return (
    <div className="mx-4 flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="min-w-0">
        <p className="truncate text-base font-semibold text-zinc-900 dark:text-zinc-50">
          {lead.businessName}
        </p>
        <p className="truncate text-sm text-zinc-500 dark:text-zinc-400">{lead.category}</p>
      </div>
      {lead.demoSiteUrl ? (
        <Link
          href={lead.demoSiteUrl}
          target="_blank"
          className="flex shrink-0 items-center gap-1 rounded-full bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          Demo <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      ) : (
        <span className="flex shrink-0 items-center gap-1 rounded-full bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-400 dark:bg-zinc-800 dark:text-zinc-500">
          <Globe className="h-3.5 w-3.5" /> No demo yet
        </span>
      )}
    </div>
  );
}
