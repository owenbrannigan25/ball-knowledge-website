export const siteConfig = {
  appName: "Ball Knowledge",
  tagline: "Think you know ball? Prove it.",
  appUrl: process.env.NEXT_PUBLIC_BALL_KNOWLEDGE_APP_URL || "https://ball-knowledge-sable.vercel.app/",
  betaUrl: process.env.NEXT_PUBLIC_BETA_URL || "#",
  extraTimeUrl: process.env.NEXT_PUBLIC_EXTRA_TIME_URL || "#",
  contactEmail: "hello@ballknowledge.app",
  socials: {
    tiktok: "#",
    instagram: "#",
    youtube: "#",
    x: "#"
  }
} as const;
