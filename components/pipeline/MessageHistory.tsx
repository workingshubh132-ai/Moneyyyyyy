import { MessageDirection } from "@/app/generated/prisma/client";
import type { Message } from "@/app/generated/prisma/client";

function formatTimestamp(date: Date): string {
  return new Date(date).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function MessageHistory({ messages }: { messages: Message[] }) {
  if (messages.length === 0) {
    return (
      <p className="px-4 text-sm text-zinc-400 dark:text-zinc-500">No messages sent yet.</p>
    );
  }

  return (
    <ul className="flex flex-col gap-2 px-4">
      {messages.map((message) => {
        const isOutbound = message.direction === MessageDirection.outbound;
        return (
          <li
            key={message.id}
            className={`flex ${isOutbound ? "justify-end" : "justify-start"}`}
          >
            <div
              className={[
                "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm",
                isOutbound
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50",
              ].join(" ")}
            >
              {message.subject && (
                <p className="mb-1 text-xs font-semibold opacity-80">{message.subject}</p>
              )}
              <p className="whitespace-pre-wrap">{message.body}</p>
              <p
                className={[
                  "mt-1.5 text-[11px] uppercase tracking-wide",
                  isOutbound ? "text-zinc-300 dark:text-zinc-600" : "text-zinc-400 dark:text-zinc-500",
                ].join(" ")}
              >
                {message.channel} · {formatTimestamp(message.sentAt)} · {message.deliveryStatus}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
