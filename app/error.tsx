"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 py-24 text-center">
      <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Something went wrong</p>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        Give it another try — nothing was lost.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-2 rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
      >
        Try again
      </button>
    </div>
  );
}
