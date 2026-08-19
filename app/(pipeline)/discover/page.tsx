import { TopBar } from "@/components/layout/TopBar";
import { DiscoverSearchForm } from "@/components/discover/DiscoverSearchForm";

export default function DiscoverPage() {
  return (
    <>
      <TopBar backHref="/leads" />
      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-4 py-4">
        <div className="px-4">
          <h1 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Discover leads
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Search OpenStreetMap for local businesses to pull into the pipeline.
          </p>
        </div>

        <div className="px-4">
          <DiscoverSearchForm />
        </div>
      </div>
    </>
  );
}
