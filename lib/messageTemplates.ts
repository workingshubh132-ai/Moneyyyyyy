type TemplateLead = {
  businessName: string;
  demoSiteUrl: string | null;
};

function senderName(): string {
  return process.env.SENDER_NAME || "Alex";
}

function absoluteDemoUrl(demoSiteUrl: string | null): string {
  if (!demoSiteUrl) return "(demo link pending)";
  const base = process.env.NEXT_PUBLIC_SITE_URL;
  return base ? `${base.replace(/\/$/, "")}${demoSiteUrl}` : demoSiteUrl;
}

export function renderOutreachMessage(lead: TemplateLead): { subject: string; body: string } {
  const link = absoluteDemoUrl(lead.demoSiteUrl);
  return {
    subject: `Made ${lead.businessName} a free website (30 sec to check out)`,
    body: `Hi there,\n\nI put together a free demo website for ${lead.businessName} — ${link}.\nTook about 30 seconds to build and it's fully live, no strings attached.\n\nHappy to hand over the files if you like it, or tweak anything that's off.\n\n${senderName()}`,
  };
}

export function renderFollowupMessage(lead: TemplateLead): { subject: string; body: string } {
  const link = absoluteDemoUrl(lead.demoSiteUrl);
  return {
    subject: `Following up — free site for ${lead.businessName}`,
    body: `Hey, just circling back on the free demo site I put together — ${link}. No pressure, happy to hand it over whenever works.\n\n${senderName()}`,
  };
}
