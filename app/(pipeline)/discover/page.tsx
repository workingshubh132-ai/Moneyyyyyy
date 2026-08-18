import { TopBar } from "@/components/layout/TopBar";
import { DiscoverSearchForm } from "@/components/discover/DiscoverSearchForm";
import { isPlacesConfigured } from "@/lib/env";

export const dynamic = "force-dynamic";

export default function DiscoverPage() {
  const configured = isPlacesConfigured();

  return (
    <>
      <TopBar backHref="/leads" />
      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-4 py-4">
        <div className="px-4">
          <h1 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Discover leads
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Search Google Places for local businesses to pull into the pipeline.
          </p>
        </div>

        <div className="px-4">
          {configured ? (
            <DiscoverSearchForm />
          ) : (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-300">
              <p className="font-medium">Google Places isn&apos;t configured yet.</p>
              <p className="mt-1">
                Add a{" "}
                <code className="rounded bg-black/10 px-1 py-0.5 dark:bg-white/10">
                  GOOGLE_PLACES_API_KEY
                </code>{" "}
                to your <code className="rounded bg-black/10 px-1 py-0.5 dark:bg-white/10">.env</code> file
                to search for new leads.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
