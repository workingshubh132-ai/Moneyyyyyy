"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LeadStatus } from "@/app/generated/prisma/client";

export function MarkDeadButton({ leadId, status }: { leadId: string; status: LeadStatus }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  if (status === LeadStatus.dead || status === LeadStatus.converted) return null;

  async function handleClick() {
    setLoading(true);
    try {
      await fetch(`/api/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: LeadStatus.dead }),
      });
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className="w-full text-center text-sm font-medium text-zinc-400 underline-offset-2 hover:text-zinc-600 hover:underline disabled:opacity-50 dark:text-zinc-500 dark:hover:text-zinc-300"
    >
      {loading ? "Marking as dead…" : "Mark as dead"}
    </button>
  );
}
