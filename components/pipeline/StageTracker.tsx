import Link from "next/link";
import { Check } from "lucide-react";
import type { Stage } from "@/app/generated/prisma/enums";
import { STAGE_CONFIG, STAGE_ORDER, getStageStatus } from "@/lib/stages";

type StageTrackerProps = {
  leadId: string;
  currentStage: Stage;
  viewedStage: Stage;
};

export function StageTracker({ leadId, currentStage, viewedStage }: StageTrackerProps) {
  return (
    <div className="overflow-x-auto px-4 py-4">
      <ol className="flex min-w-max items-start gap-1">
        {STAGE_ORDER.map((stage, i) => {
          const status = getStageStatus(stage, currentStage);
          const isViewed = stage === viewedStage;
          const clickable = status !== "pending";
          const isLast = i === STAGE_ORDER.length - 1;

          const circle = (
            <span
              className={[
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold transition-colors",
                status === "done" &&
                  "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900",
                status === "active" &&
                  "border-zinc-900 bg-white text-zinc-900 dark:border-zinc-100 dark:bg-zinc-950 dark:text-zinc-100",
                status === "pending" &&
                  "border-zinc-300 bg-white text-zinc-300 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-700",
                isViewed && status !== "pending" && "ring-2 ring-offset-2 ring-zinc-900 dark:ring-zinc-100 dark:ring-offset-zinc-950",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {status === "done" ? <Check className="h-4 w-4" /> : i + 1}
            </span>
          );

          return (
            <li key={stage} className="flex items-start">
              <div className="flex w-16 flex-col items-center gap-1.5 text-center">
                {clickable ? (
                  <Link href={`/leads/${leadId}?stage=${stage}`} aria-label={STAGE_CONFIG[stage].label}>
                    {circle}
                  </Link>
                ) : (
                  circle
                )}
                <span
                  className={[
                    "text-[11px] leading-tight",
                    status === "pending"
                      ? "text-zinc-300 dark:text-zinc-700"
                      : "text-zinc-600 dark:text-zinc-400",
                  ].join(" ")}
                >
                  {STAGE_CONFIG[stage].label}
                </span>
              </div>
              {!isLast && (
                <div
                  className={[
                    "mt-4 h-0.5 w-6 shrink-0",
                    status === "done" ? "bg-zinc-900 dark:bg-zinc-100" : "bg-zinc-200 dark:bg-zinc-800",
                  ].join(" ")}
                />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
