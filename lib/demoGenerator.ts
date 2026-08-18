import { getCategoryDefaults } from "@/lib/categoryDefaults";

export type CopyBlock = {
  headline: string;
  tagline: string;
  about: string;
  services: string[];
  cta: string;
};

type GeneratorLead = {
  businessName: string;
  category: string;
  address: string | null;
};

function extractLocation(address: string | null): string | null {
  if (!address) return null;
  // "412 Congress Ave, Austin, TX" -> "Austin, TX"
  const parts = address.split(",").map((p) => p.trim());
  return parts.length >= 2 ? parts.slice(-2).join(", ") : null;
}

/**
 * Template-based for now. This is the seam a future LLM copywriting step
 * plugs into -- callers only depend on this function's signature, not on
 * how the copy gets produced.
 */
export async function generateCopy(lead: GeneratorLead): Promise<CopyBlock> {
  const defaults = getCategoryDefaults(lead.category);
  const location = extractLocation(lead.address);

  return {
    headline: lead.businessName,
    tagline: defaults.taglineHint,
    about: location
      ? `${lead.businessName} proudly serves ${location} with dependable, friendly service.`
      : `${lead.businessName} is a local, community-focused business.`,
    services: defaults.services,
    cta: defaults.cta,
  };
}

export function selectPhotos(category: string): string[] {
  return [...getCategoryDefaults(category).photoSet];
}

export type DemoSite = {
  demoCopy: CopyBlock;
  photoUrls: string[];
  demoSiteUrl: string;
};

export async function buildDemoSite(lead: GeneratorLead & { slug: string }): Promise<DemoSite> {
  const [demoCopy, photoUrls] = [await generateCopy(lead), selectPhotos(lead.category)];
  return {
    demoCopy,
    photoUrls,
    demoSiteUrl: `/demo/${lead.slug}`,
  };
}
