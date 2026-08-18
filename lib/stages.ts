import { Stage } from "@/app/generated/prisma/client";

export const STAGE_ORDER: Stage[] = [
  Stage.discover,
  Stage.qualify,
  Stage.build,
  Stage.review,
  Stage.outreach,
  Stage.launch,
];

type StageInfo = {
  order: number;
  label: string;
  title: string;
  subcopy: string;
};

export const STAGE_CONFIG: Record<Stage, StageInfo> = {
  [Stage.discover]: {
    order: 0,
    label: "Discover",
    title: "Phase 1 — Discover",
    subcopy: "Sourced from a Google Places search — no manual entry needed.",
  },
  [Stage.qualify]: {
    order: 1,
    label: "Qualify",
    title: "Phase 2 — Qualify",
    subcopy: "Prioritizing leads with no existing website.",
  },
  [Stage.build]: {
    order: 2,
    label: "Build",
    title: "Phase 3 — Build",
    subcopy: "Auto-generates a free demo site from the business's info.",
  },
  [Stage.review]: {
    order: 3,
    label: "Review",
    title: "Phase 4 — Review",
    subcopy: "A quick internal QA pass on the demo before it goes out.",
  },
  [Stage.outreach]: {
    order: 4,
    label: "Outreach",
    title: "Phase 5 — Outreach",
    subcopy: "Auto-sent by default — converts better with a 5-day follow-up.",
  },
  [Stage.launch]: {
    order: 5,
    label: "Launch",
    title: "Phase 6 — Launch",
    subcopy: "Deal converts — the demo becomes their real site.",
  },
};

export function getStageOrder(stage: Stage): number {
  return STAGE_CONFIG[stage].order;
}

export function getNextStage(stage: Stage): Stage | null {
  return STAGE_ORDER[getStageOrder(stage) + 1] ?? null;
}

export function isValidAdvance(from: Stage, to: Stage): boolean {
  return getStageOrder(to) === getStageOrder(from) + 1;
}

export type StageStatus = "done" | "active" | "pending";

export function getStageStatus(stage: Stage, currentStage: Stage): StageStatus {
  const diff = getStageOrder(stage) - getStageOrder(currentStage);
  if (diff < 0) return "done";
  if (diff === 0) return "active";
  return "pending";
}

/** Clamp a requested "viewed" stage so it never exceeds the lead's actual current stage. */
export function clampViewedStage(requested: Stage | null, currentStage: Stage): Stage {
  if (requested && getStageOrder(requested) <= getStageOrder(currentStage)) {
    return requested;
  }
  return currentStage;
}

export function parseStage(value: string | undefined): Stage | null {
  if (!value) return null;
  return (STAGE_ORDER as string[]).includes(value) ? (value as Stage) : null;
}
