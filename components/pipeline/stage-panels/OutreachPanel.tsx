import type { Message } from "@/app/generated/prisma/client";
import { MessageHistory } from "@/components/pipeline/MessageHistory";

export function OutreachPanel({ messages }: { messages: Message[] }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="mx-4 text-xs font-semibold uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
        Message history
      </p>
      <MessageHistory messages={messages} />
    </div>
  );
}
