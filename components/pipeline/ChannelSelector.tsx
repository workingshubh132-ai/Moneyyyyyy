"use client";

import { MessageCircle, Phone, Camera, type LucideIcon } from "lucide-react";
import { Channel } from "@/app/generated/prisma/enums";

const OPTIONS: { value: Channel; label: string; icon: LucideIcon }[] = [
  { value: Channel.whatsapp, label: "WhatsApp", icon: MessageCircle },
  { value: Channel.sms, label: "SMS · Voice", icon: Phone },
  { value: Channel.instagram, label: "Instagram", icon: Camera },
];

export function ChannelSelector({
  value,
  onChange,
}: {
  value: Channel;
  onChange: (channel: Channel) => void;
}) {
  return (
    <div className="flex gap-2">
      {OPTIONS.map(({ value: channel, label, icon: Icon }) => {
        const active = value === channel;
        return (
          <button
            key={channel}
            type="button"
            onClick={() => onChange(channel)}
            className={[
              "flex flex-1 flex-col items-center gap-1 rounded-xl border px-2 py-2.5 text-xs font-medium transition-colors",
              active
                ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300",
            ].join(" ")}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        );
      })}
    </div>
  );
}
