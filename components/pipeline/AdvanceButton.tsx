"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Stage } from "@/app/generated/prisma/client";
import { getNextStage, STAGE_CONFIG } from "@/lib/stages";

export function AdvanceButton({ leadId, currentStage }: { leadId: string; currentStage: Stage }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const nextStage = getNextStage(currentStage);
  if (!nextStage) return null;

  const label =
    nextStage === Stage.launch ? "Mark Converted & Launch" : `Advance to ${STAGE_CONFIG[nextStage].label}`;

  async function handleClick() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/leads/${leadId}/advance`, { method: "POST" });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        setError(body?.message ?? "Couldn't advance this lead.");
        return;
      }
      router.push(`/leads/${leadId}?stage=${nextStage}`);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
      <button
        type="button"
        onClick={handleClick}
        disabled={loading}
        className="w-full rounded-full bg-zinc-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
      >
        {loading ? "Advancing…" : label}
      </button>
    </div>
  );
}
