"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function GenerateDemoButton({ leadId, hasDemo }: { leadId: string; hasDemo: boolean }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/leads/${leadId}/generate-demo`, { method: "POST" });
      if (!res.ok) {
        setError("Couldn't generate a demo. Try again.");
        return;
      }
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
        className="rounded-full bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
      >
        {loading ? "Generating…" : hasDemo ? "Regenerate Demo" : "Generate Demo"}
      </button>
    </div>
  );
}
