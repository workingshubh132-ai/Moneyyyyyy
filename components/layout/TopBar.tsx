import Link from "next/link";
import { ArrowLeft, CircleUserRound } from "lucide-react";

type TopBarProps = {
  backHref?: string;
  /** 0-1 fraction filled. Omit to hide the progress bar. */
  progress?: number;
};

export function TopBar({ backHref, progress }: TopBarProps) {
  const pct = progress === undefined ? 0 : Math.min(1, Math.max(0, progress)) * 100;

  return (
    <div className="sticky top-0 z-10 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-black/90">
      <div className="mx-auto flex h-14 max-w-xl items-center justify-between px-4">
        {backHref ? (
          <Link
            href={backHref}
            aria-label="Back"
            className="-ml-2 flex h-9 w-9 items-center justify-center rounded-full text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
        ) : (
          <span className="h-9 w-9" />
        )}
        <span className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Lead → Launch
        </span>
        <span
          aria-hidden
          className="-mr-2 flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 dark:text-zinc-600"
        >
          <CircleUserRound className="h-5 w-5" />
        </span>
      </div>
      <div className="h-0.5 w-full bg-zinc-100 dark:bg-zinc-900">
        <div
          className="h-full bg-zinc-900 transition-[width] duration-300 dark:bg-zinc-100"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
