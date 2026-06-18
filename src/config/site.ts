export const siteConfig = {
  name: "KitCat Journal",
  tagline: "Expert insights for cat lovers and curious pet parents",
  description:
    "A modern niche blog covering cat care, health, nutrition, and behavior — written for owners who want trustworthy, actionable advice.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://kitcat.pages.dev",
  locale: "en_US",
  niche: "cats",
  postsPerPage: 6,
  author: {
    name: "KitCat Editorial Team",
    email: "hello@kitcatjournal.com",
    avatar: "/images/authors/editorial-team.svg",
    bio: "We research, interview veterinarians, and translate complex cat care topics into clear, practical guides.",
  },
  social: {
    twitter: "@kitcatjournal",
    facebook: "kitcatjournal",
    instagram: "kitcatjournal",
  },
  categories: [
    {
      slug: "cats",
      name: "Cats",
      description: "Breeds, adoption, and everyday cat life.",
    },
    {
      slug: "health",
      name: "Health",
      description: "Wellness, symptoms, and preventive care.",
    },
    {
      slug: "nutrition",
      name: "Nutrition",
      description: "Food, feeding schedules, and diet science.",
    },
    {
      slug: "behavior",
      name: "Behavior",
      description: "Training, enrichment, and understanding feline psychology.",
    },
  ],
  ads: {
    enabled: false,
  },
  analytics: {
    googleAnalyticsId: process.env.NEXT_PUBLIC_GA_ID,
    googleSearchConsoleId: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
    microsoftClarityId: process.env.NEXT_PUBLIC_CLARITY_ID,
  },
} as const;

export type SiteConfig = typeof siteConfig;
