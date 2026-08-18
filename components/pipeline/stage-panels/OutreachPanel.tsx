import type { Lead, Message } from "@/app/generated/prisma/client";
import { Channel } from "@/app/generated/prisma/enums";
import { renderOutreachMessage } from "@/lib/messageTemplates";
import { MessageHistory } from "@/components/pipeline/MessageHistory";
import { DraftMessagePanel } from "@/components/pipeline/DraftMessagePanel";

export function OutreachPanel({
  lead,
  messages,
  canCompose,
}: {
  lead: Lead;
  messages: Message[];
  canCompose: boolean;
}) {
  const template = renderOutreachMessage(lead);

  return (
    <div className="flex flex-col gap-4">
      {canCompose && (
        <DraftMessagePanel
          leadId={lead.id}
          defaultChannel={lead.outreachChannel ?? Channel.whatsapp}
          defaultSubject={template.subject}
          defaultBody={template.body}
        />
      )}

      <div className="flex flex-col gap-2">
        <p className="mx-4 text-xs font-semibold uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
          Message history
        </p>
        <MessageHistory messages={messages} />
      </div>
    </div>
  );
}
