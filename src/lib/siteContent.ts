import {
  BadgeCheck,
  Brain,
  CalendarDays,
  Flame,
  Gauge,
  Goal,
  HelpCircle,
  MessageCircleQuestion,
  Share2,
  ShieldCheck,
  Swords,
  Trophy,
  Users,
  Zap
} from "lucide-react";

type ModeAccent = "yellow" | "teal" | "pitch" | "coral" | "cream";

export const navItems = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Modes", href: "#modes" },
  { label: "Add to home screen", href: "#add-to-home-screen" },
  { label: "EXTRA TIME", href: "#extra-time" }
];

export const challengeStripItems = [
  "60-second football knowledge challenges",
  "Daily Five",
  "Climb divisions",
  "Beat your mates",
  "Expose casuals",
  "Add to home screen"
];

export const audienceItems = [
  "Football fans who think they know ball",
  "Football Manager, EA FC, and FPL-style obsessives",
  "People who love quizzes, stats, lineups, players, seasons, and debates",
  "Fans who want quick daily football challenges"
];

export const modeCards = [
  {
    title: "Weekly Season / League Rush",
    tag: "Competitive",
    description: "Your best Rush scores decide your table position. Climb from Grassroots and prove your level.",
    status: "In beta",
    accent: "yellow",
    icon: Trophy
  },
  {
    title: "Daily Five",
    tag: "5 today",
    description: "Five football questions every day. Same challenge. No excuses.",
    status: "In beta",
    accent: "yellow",
    icon: CalendarDays
  },
  {
    title: "Rush 60",
    tag: "60 sec",
    description: "Sixty seconds to answer fast and expose your football knowledge.",
    status: "In beta",
    accent: "teal",
    icon: Gauge
  },
  {
    title: "Who Am I?",
    tag: "Clues",
    description: "Guess the player from the clues before it gets obvious.",
    status: "In beta",
    accent: "cream",
    icon: HelpCircle
  },
  {
    title: "Fact Check",
    tag: "Facts",
    description: "One true answer. Spot the fact and call out the nonsense.",
    status: "In beta",
    accent: "pitch",
    icon: BadgeCheck
  },
  {
    title: "Combined 11",
    tag: "4-3-3",
    description: "Build or judge football XIs from football's biggest clubs, players, and eras.",
    status: "In beta",
    accent: "teal",
    icon: Users
  },
  {
    title: "Versus / Hot Takes",
    tag: "Debate",
    description: "Debate, compare, and test your football opinions.",
    status: "In beta",
    accent: "coral",
    icon: Flame
  }
] satisfies Array<{
  title: string;
  tag: string;
  description: string;
  status: string;
  accent: ModeAccent;
  icon: typeof Trophy;
}>;

export const howItWorksSteps = [
  {
    title: "Open the app",
    description: "No long setup. No App Store download required.",
    icon: Zap
  },
  {
    title: "Pick a mode",
    description: "Choose a daily challenge, Rush round, clue game, or debate mode.",
    icon: Goal
  },
  {
    title: "Test your football knowledge",
    description: "Answer fast, stay sharp, and see if your memory survives the pressure.",
    icon: Brain
  },
  {
    title: "Track or share your score",
    description: "Play a round, compare the result, then add it to your home screen.",
    icon: Share2
  }
];

export const installSteps = {
  iphone: [
    "Open Ball Knowledge in Safari",
    "Tap the Share button",
    "Tap Add to Home Screen",
    "Launch it like a normal app"
  ],
  android: [
    "Open Ball Knowledge in Chrome",
    "Tap the menu button",
    "Tap Add to Home screen or Install app",
    "Launch it from your home screen"
  ]
};

export const previewCards = [
  {
    title: "Weekly Season",
    label: "Competitive",
    description: "Your best Rush scores decide your table position.",
    variant: "season"
  },
  {
    title: "Core Modes",
    label: "Daily / Debate / Mini",
    description: "Daily Five, Combined 11, Fact Check, Who Am I?, Versus, Hot Takes.",
    variant: "modes"
  },
  {
    title: "Rush 60",
    label: "Beat the clock",
    description: "A fast round built for football knowledge under pressure.",
    variant: "challenge"
  },
  {
    title: "Result Card",
    label: "Shareable score",
    description: "Promotion secured. Beat my score.",
    variant: "result"
  }
] as const;

export const faqs = [
  {
    question: "Is Ball Knowledge free?",
    answer: "Ball Knowledge is currently in beta. The beta can be played through the app link."
  },
  {
    question: "Do I need to download it from the App Store?",
    answer: "No. Open it in your browser and add it to your home screen."
  },
  {
    question: "Is this just a football quiz app?",
    answer: "No. Ball Knowledge is built around pressure, modes, scores, seasons, and proving your football knowledge."
  },
  {
    question: "Can I play on mobile?",
    answer: "Yes. Ball Knowledge is designed mobile-first."
  },
  {
    question: "Can I challenge friends?",
    answer: "Yes, the goal is to make scores and challenges easy to share as the beta develops."
  },
  {
    question: "Are more modes coming?",
    answer: "Yes. Ball Knowledge is being developed with more modes, competitive features, and shareable challenges."
  }
];

export const socialLinks = [
  { label: "TikTok", key: "tiktok", icon: Swords },
  { label: "Instagram", key: "instagram", icon: ShieldCheck },
  { label: "YouTube", key: "youtube", icon: MessageCircleQuestion },
  { label: "X / Twitter", key: "x", icon: Share2 }
] as const;
