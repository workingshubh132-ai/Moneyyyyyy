import { notFound } from "next/navigation";
import { Stage } from "@/app/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { clampViewedStage, getStageOrder, parseStage, STAGE_ORDER } from "@/lib/stages";
import { TopBar } from "@/components/layout/TopBar";
import { StageTracker } from "@/components/pipeline/StageTracker";
import { StageTitle } from "@/components/pipeline/StageTitle";
import { LeadCard } from "@/components/pipeline/LeadCard";
import { DiscoverPanel } from "@/components/pipeline/stage-panels/DiscoverPanel";
import { QualifyPanel } from "@/components/pipeline/stage-panels/QualifyPanel";
import { BuildPanel } from "@/components/pipeline/stage-panels/BuildPanel";
import { ReviewPanel } from "@/components/pipeline/stage-panels/ReviewPanel";
import { OutreachPanel } from "@/components/pipeline/stage-panels/OutreachPanel";
import { LaunchPanel } from "@/components/pipeline/stage-panels/LaunchPanel";
import { AdvanceButton } from "@/components/pipeline/AdvanceButton";
import { MarkDeadButton } from "@/components/pipeline/MarkDeadButton";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ stage?: string }>;
};

export default async function LeadDetailPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { stage: stageParam } = await searchParams;

  const lead = await prisma.lead.findUnique({
    where: { id },
    include: { messages: { orderBy: { sentAt: "asc" } } },
  });

  if (!lead) notFound();

  const viewedStage = clampViewedStage(parseStage(stageParam), lead.stage);
  const progress = (getStageOrder(lead.stage) + 1) / STAGE_ORDER.length;

  return (
    <>
      <TopBar backHref="/leads" progress={progress} />
      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-4 pb-8">
        <StageTracker leadId={lead.id} currentStage={lead.stage} viewedStage={viewedStage} />
        <StageTitle stage={viewedStage} />
        <LeadCard lead={lead} />

        {viewedStage === Stage.discover && <DiscoverPanel lead={lead} />}
        {viewedStage === Stage.qualify && <QualifyPanel lead={lead} />}
        {viewedStage === Stage.build && (
          <BuildPanel lead={lead} canGenerate={viewedStage === lead.stage} />
        )}
        {viewedStage === Stage.review && <ReviewPanel lead={lead} />}
        {viewedStage === Stage.outreach && (
          <OutreachPanel lead={lead} messages={lead.messages} canCompose={viewedStage === lead.stage} />
        )}
        {viewedStage === Stage.launch && <LaunchPanel lead={lead} />}

        {viewedStage === lead.stage && (
          <div className="mx-4 mt-2 flex flex-col gap-3">
            <AdvanceButton leadId={lead.id} currentStage={lead.stage} />
            <MarkDeadButton leadId={lead.id} status={lead.status} />
          </div>
        )}
      </div>
    </>
  );
}
