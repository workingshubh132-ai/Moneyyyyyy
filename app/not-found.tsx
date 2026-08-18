import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 py-24 text-center">
      <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Not found</p>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        That lead or page doesn&apos;t exist.
      </p>
      <Link
        href="/leads"
        className="mt-2 rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
      >
        Back to pipeline
      </Link>
    </div>
  );
}
