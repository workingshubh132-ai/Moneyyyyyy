"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Channel } from "@/app/generated/prisma/enums";
import { ChannelSelector } from "@/components/pipeline/ChannelSelector";

type Props = {
  leadId: string;
  defaultChannel: Channel;
  defaultSubject: string;
  defaultBody: string;
};

export function DraftMessagePanel({ leadId, defaultChannel, defaultSubject, defaultBody }: Props) {
  const router = useRouter();
  const [channel, setChannel] = useState<Channel>(defaultChannel);
  const [subject, setSubject] = useState(defaultSubject);
  const [body, setBody] = useState(defaultBody);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSend() {
    setSending(true);
    setError(null);
    try {
      const res = await fetch(`/api/leads/${leadId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ channel, subject, body, direction: "outbound" }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(data?.error ?? "Couldn't send this message.");
        return;
      }
      router.refresh();
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="mx-4 flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <ChannelSelector value={channel} onChange={setChannel} />
      <input
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        placeholder="Subject"
        className="rounded-lg border border-zinc-200 bg-transparent px-3 py-2 text-sm font-medium text-zinc-900 outline-none focus:border-zinc-400 dark:border-zinc-800 dark:text-zinc-50"
      />
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={6}
        className="resize-none rounded-lg border border-zinc-200 bg-transparent px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-400 dark:border-zinc-800 dark:text-zinc-50"
      />
      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
      <button
        type="button"
        onClick={handleSend}
        disabled={sending || body.trim() === ""}
        className="rounded-full bg-zinc-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
      >
        {sending ? "Sending…" : "Send"}
      </button>
    </div>
  );
}
