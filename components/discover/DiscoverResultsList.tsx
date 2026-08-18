import Link from "next/link";

type ResultLead = { id: string; businessName: string; category: string };

type Props = {
  result: { created: ResultLead[]; skippedCount: number; totalFound: number };
};

export function DiscoverResultsList({ result }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        Found {result.totalFound} · added {result.created.length} new
        {result.skippedCount > 0 && ` · skipped ${result.skippedCount} already in your pipeline`}
      </p>
      {result.created.map((lead) => (
        <Link
          key={lead.id}
          href={`/leads/${lead.id}`}
          className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-white p-4 text-sm shadow-sm hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900"
        >
          <span className="font-medium text-zinc-900 dark:text-zinc-50">{lead.businessName}</span>
          <span className="text-zinc-400 dark:text-zinc-500">{lead.category}</span>
        </Link>
      ))}
    </div>
  );
}
