import type { Stage } from "@/app/generated/prisma/enums";
import { STAGE_CONFIG } from "@/lib/stages";

export function StageTitle({ stage }: { stage: Stage }) {
  const config = STAGE_CONFIG[stage];
  return (
    <div className="px-4 pb-1">
      <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        {config.title}
      </h1>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{config.subcopy}</p>
    </div>
  );
}
