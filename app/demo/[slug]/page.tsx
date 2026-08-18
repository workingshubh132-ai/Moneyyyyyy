import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { DemoTemplate } from "@/components/demo/DemoTemplate";
import type { CopyBlock } from "@/lib/demoGenerator";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function DemoPage({ params }: Props) {
  const { slug } = await params;
  const lead = await prisma.lead.findUnique({ where: { slug } });

  if (!lead) notFound();

  if (!lead.demoCopy) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Demo not generated yet</p>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          This site is still being put together.
        </p>
      </div>
    );
  }

  const copy = lead.demoCopy as unknown as CopyBlock;
  const photoUrls = (lead.photoUrls as unknown as string[] | null) ?? [];

  return (
    <DemoTemplate
      businessName={lead.businessName}
      category={lead.category}
      phone={lead.phone}
      address={lead.address}
      copy={copy}
      photoUrls={photoUrls}
    />
  );
}
