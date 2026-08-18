export type CategoryDefaults = {
  services: string[];
  cta: string;
  photoSet: [string, string];
  taglineHint: string;
};

const CATEGORY_DEFAULTS: Record<string, CategoryDefaults> = {
  dental: {
    services: ["Checkups & Cleanings", "Cosmetic Dentistry", "Emergency Care", "Invisalign"],
    cta: "Book Your Visit",
    photoSet: ["/demo-placeholders/dental-1.svg", "/demo-placeholders/dental-2.svg"],
    taglineHint: "Modern, gentle dental care for the whole family.",
  },
  nail: {
    services: ["Manicures", "Pedicures", "Gel & Acrylic", "Nail Art"],
    cta: "Book an Appointment",
    photoSet: ["/demo-placeholders/nail-1.svg", "/demo-placeholders/nail-2.svg"],
    taglineHint: "Fresh nails, friendly service, no wait.",
  },
  auto: {
    services: ["Oil Changes", "Brake Service", "Diagnostics", "Tire Rotation"],
    cta: "Schedule Service",
    photoSet: ["/demo-placeholders/auto-1.svg", "/demo-placeholders/auto-2.svg"],
    taglineHint: "Honest, reliable auto repair — done right the first time.",
  },
  plumb: {
    services: ["Leak Repair", "Drain Cleaning", "Water Heaters", "Emergency Calls"],
    cta: "Request a Quote",
    photoSet: ["/demo-placeholders/plumbing-1.svg", "/demo-placeholders/plumbing-2.svg"],
    taglineHint: "Fast, dependable plumbing when you need it most.",
  },
  yoga: {
    services: ["Vinyasa Flow", "Beginner Classes", "Private Sessions", "Meditation"],
    cta: "Try a Free Class",
    photoSet: ["/demo-placeholders/yoga-1.svg", "/demo-placeholders/yoga-2.svg"],
    taglineHint: "Find your balance in a welcoming, all-levels studio.",
  },
  gym: {
    services: ["Personal Training", "Group Classes", "Open Gym Access", "Nutrition Coaching"],
    cta: "Claim Your Free Trial",
    photoSet: ["/demo-placeholders/gym-1.svg", "/demo-placeholders/gym-2.svg"],
    taglineHint: "Train harder. Recover smarter. Right in your neighborhood.",
  },
  fitness: {
    services: ["Personal Training", "Group Classes", "Open Gym Access", "Nutrition Coaching"],
    cta: "Claim Your Free Trial",
    photoSet: ["/demo-placeholders/gym-1.svg", "/demo-placeholders/gym-2.svg"],
    taglineHint: "Train harder. Recover smarter. Right in your neighborhood.",
  },
  restaurant: {
    services: ["Dine-In", "Takeout", "Catering", "Private Events"],
    cta: "View the Menu",
    photoSet: ["/demo-placeholders/restaurant-1.svg", "/demo-placeholders/restaurant-2.svg"],
    taglineHint: "Fresh, local, made-to-order.",
  },
  salon: {
    services: ["Haircuts", "Color", "Styling", "Treatments"],
    cta: "Book Your Appointment",
    photoSet: ["/demo-placeholders/salon-1.svg", "/demo-placeholders/salon-2.svg"],
    taglineHint: "Look good, feel good — every visit.",
  },
  hair: {
    services: ["Haircuts", "Color", "Styling", "Treatments"],
    cta: "Book Your Appointment",
    photoSet: ["/demo-placeholders/salon-1.svg", "/demo-placeholders/salon-2.svg"],
    taglineHint: "Look good, feel good — every visit.",
  },
};

const GENERIC_DEFAULT: CategoryDefaults = {
  services: ["Consultations", "Custom Solutions", "Friendly Service", "Flexible Scheduling"],
  cta: "Get In Touch",
  photoSet: ["/demo-placeholders/generic-1.svg", "/demo-placeholders/generic-2.svg"],
  taglineHint: "Proudly serving the local community.",
};

export function getCategoryDefaults(category: string): CategoryDefaults {
  const key = category.toLowerCase();
  for (const [needle, defaults] of Object.entries(CATEGORY_DEFAULTS)) {
    if (key.includes(needle)) return defaults;
  }
  return GENERIC_DEFAULT;
}
