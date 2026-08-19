import Link from "next/link";
import { Search } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { TopBar } from "@/components/layout/TopBar";
import { LeadListItem } from "@/components/dashboard/LeadListItem";

export const dynamic = "force-dynamic";

export default async function LeadsPage() {
  const leads = await prisma.lead.findMany({ orderBy: { updatedAt: "desc" } });

  return (
    <>
      <TopBar />
      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-4 py-4">
        <div className="flex items-center justify-between px-4">
          <h1 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Pipeline
          </h1>
          <Link
            href="/discover"
            className="flex items-center gap-1.5 rounded-full bg-zinc-900 px-3.5 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            <Search className="h-4 w-4" />
            Discover
          </Link>
        </div>
        <div className="flex flex-col gap-2 px-4">
          {leads.length === 0 ? (
            <p className="py-12 text-center text-sm text-zinc-400 dark:text-zinc-500">
              No leads yet — search OpenStreetMap to find your first one.
            </p>
          ) : (
            leads.map((lead) => <LeadListItem key={lead.id} lead={lead} />)
          )}
        </div>
      </div>
    </>
  );
}
