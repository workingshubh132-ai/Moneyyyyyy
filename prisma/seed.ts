import "dotenv/config";
import {
  Stage,
  LeadStatus,
  Channel,
  MessageDirection,
  DeliveryStatus,
} from "../app/generated/prisma/client";
import { prisma } from "../lib/prisma";

function daysAgo(n: number): Date {
  return new Date(Date.now() - n * 24 * 60 * 60 * 1000);
}

type SeedMessage = {
  channel: (typeof Channel)[keyof typeof Channel];
  direction: (typeof MessageDirection)[keyof typeof MessageDirection];
  subject?: string;
  body: string;
  sentAt: Date;
  deliveryStatus: (typeof DeliveryStatus)[keyof typeof DeliveryStatus];
};

type SeedLead = {
  slug: string;
  businessName: string;
  category: string;
  phone?: string;
  whatsappNumber?: string;
  instagramHandle?: string;
  address?: string;
  googlePlaceId: string;
  hasWebsite: boolean;
  websiteUri?: string;
  photoUrls?: string[];
  demoCopy?: {
    headline: string;
    tagline: string;
    about: string;
    services: string[];
    cta: string;
  };
  demoSiteUrl?: string;
  stage: (typeof Stage)[keyof typeof Stage];
  outreachChannel?: (typeof Channel)[keyof typeof Channel];
  outreachSentAt?: Date;
  followupCount: number;
  lastContactedAt?: Date;
  status: (typeof LeadStatus)[keyof typeof LeadStatus];
  notes?: string;
  messages: SeedMessage[];
};

const leads: SeedLead[] = [
  {
    slug: "smile-studio-dental-clinic",
    businessName: "Smile Studio Dental Clinic",
    category: "Dental Clinic",
    phone: "+15125550142",
    whatsappNumber: "+15125550142",
    address: "412 Congress Ave, Austin, TX",
    googlePlaceId: "seed-smile-studio-dental",
    hasWebsite: false,
    photoUrls: ["/demo-placeholders/dental-1.jpg", "/demo-placeholders/dental-2.jpg"],
    demoCopy: {
      headline: "Smile Studio Dental Clinic",
      tagline: "Modern, gentle dental care in the heart of Austin.",
      about:
        "Smile Studio Dental Clinic has been serving Austin families with friendly, judgment-free dental care.",
      services: ["Checkups & Cleanings", "Cosmetic Dentistry", "Emergency Care", "Invisalign"],
      cta: "Book Your Visit",
    },
    demoSiteUrl: "/demo/smile-studio-dental-clinic",
    stage: Stage.outreach,
    outreachChannel: Channel.whatsapp,
    outreachSentAt: daysAgo(6),
    followupCount: 0,
    lastContactedAt: daysAgo(6),
    status: LeadStatus.contacted,
    messages: [
      {
        channel: Channel.whatsapp,
        direction: MessageDirection.outbound,
        subject: "Made Smile Studio Dental Clinic a free website (30 sec to check out)",
        body: "Hi there,\n\nI put together a free demo website for Smile Studio Dental Clinic — /demo/smile-studio-dental-clinic.\nTook about 30 seconds to build and it's fully live, no strings attached.\n\nHappy to hand over the files if you like it, or tweak anything that's off.\n\nAlex",
        sentAt: daysAgo(6),
        deliveryStatus: DeliveryStatus.delivered,
      },
    ],
  },
  {
    slug: "phams-nail-bar",
    businessName: "Pham's Nail Bar",
    category: "Nail Salon",
    phone: "+15125550187",
    address: "88 E 6th St, Austin, TX",
    googlePlaceId: "seed-phams-nail-bar",
    hasWebsite: false,
    stage: Stage.discover,
    followupCount: 0,
    status: LeadStatus.new,
    messages: [],
  },
  {
    slug: "rustys-auto-repair",
    businessName: "Rusty's Auto Repair",
    category: "Auto Repair Shop",
    phone: "+15125550119",
    address: "2200 S Lamar Blvd, Austin, TX",
    googlePlaceId: "seed-rustys-auto-repair",
    hasWebsite: false,
    stage: Stage.qualify,
    followupCount: 0,
    status: LeadStatus.new,
    messages: [],
  },
  {
    slug: "coastal-plumbing-co",
    businessName: "Coastal Plumbing Co.",
    category: "Plumbing",
    phone: "+15125550164",
    address: "900 E 7th St, Austin, TX",
    googlePlaceId: "seed-coastal-plumbing-co",
    hasWebsite: true,
    websiteUri: "https://coastalplumbingco-example.com",
    stage: Stage.qualify,
    followupCount: 0,
    status: LeadStatus.new,
    notes: "Already has a website — low priority, keeping for comparison in Qualify view.",
    messages: [],
  },
  {
    slug: "blue-ridge-yoga-studio",
    businessName: "Blue Ridge Yoga Studio",
    category: "Yoga Studio",
    phone: "+15125550173",
    instagramHandle: "@blueridgeyoga",
    address: "1500 Barton Springs Rd, Austin, TX",
    googlePlaceId: "seed-blue-ridge-yoga",
    hasWebsite: false,
    stage: Stage.build,
    followupCount: 0,
    status: LeadStatus.new,
    messages: [],
  },
  {
    slug: "ironclad-fitness-gym",
    businessName: "Ironclad Fitness Gym",
    category: "Gym",
    phone: "+15125550198",
    whatsappNumber: "+15125550198",
    instagramHandle: "@ironcladfitness",
    address: "3300 Bee Cave Rd, Austin, TX",
    googlePlaceId: "seed-ironclad-fitness",
    hasWebsite: false,
    photoUrls: ["/demo-placeholders/gym-1.jpg", "/demo-placeholders/gym-2.jpg"],
    demoCopy: {
      headline: "Ironclad Fitness Gym",
      tagline: "Train harder. Recover smarter. Right in your neighborhood.",
      about:
        "Ironclad Fitness Gym is Austin's home for strength training, group classes, and personal coaching.",
      services: ["Personal Training", "Group Classes", "Open Gym Access", "Nutrition Coaching"],
      cta: "Claim Your Free Trial",
    },
    demoSiteUrl: "/demo/ironclad-fitness-gym",
    stage: Stage.launch,
    outreachChannel: Channel.sms,
    outreachSentAt: daysAgo(14),
    followupCount: 1,
    lastContactedAt: daysAgo(4),
    status: LeadStatus.converted,
    messages: [
      {
        channel: Channel.sms,
        direction: MessageDirection.outbound,
        subject: "Made Ironclad Fitness Gym a free website (30 sec to check out)",
        body: "Hi there,\n\nI put together a free demo website for Ironclad Fitness Gym — /demo/ironclad-fitness-gym.\nTook about 30 seconds to build and it's fully live, no strings attached.\n\nHappy to hand over the files if you like it, or tweak anything that's off.\n\nAlex",
        sentAt: daysAgo(14),
        deliveryStatus: DeliveryStatus.delivered,
      },
      {
        channel: Channel.sms,
        direction: MessageDirection.outbound,
        subject: "Following up — free site for Ironclad Fitness Gym",
        body: "Hey, just circling back on the free demo site I put together — /demo/ironclad-fitness-gym. No pressure, happy to hand it over whenever works.",
        sentAt: daysAgo(9),
        deliveryStatus: DeliveryStatus.delivered,
      },
      {
        channel: Channel.sms,
        direction: MessageDirection.inbound,
        body: "This looks great! Yes let's move forward, how do we get this live?",
        sentAt: daysAgo(4),
        deliveryStatus: DeliveryStatus.read,
      },
    ],
  },
];

async function main() {
  for (const { messages, ...fields } of leads) {
    const lead = await prisma.lead.upsert({
      where: { slug: fields.slug },
      update: fields,
      create: fields,
    });

    await prisma.message.deleteMany({ where: { leadId: lead.id } });
    if (messages.length > 0) {
      await prisma.message.createMany({
        data: messages.map((m) => ({ ...m, leadId: lead.id })),
      });
    }

    console.log(`Seeded: ${lead.businessName} (${lead.stage})`);
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
