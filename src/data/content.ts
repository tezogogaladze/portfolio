// ─── SITE CONTENT ───────────────────────────────────────────────────────────
// Types are exported so you can reuse them across components.

export type Project = {
  title: string;
  description: string;
  /** Primary link (live app, store, or demo). */
  url: string;
  /** Optional source repository. */
  repoUrl?: string;
  technologies: string[];
};

export type SocialLink = {
  label: string;
  url: string;
};

// ─── PERSONAL INFO ───────────────────────────────────────────────────────────

export const personalInfo = {
  title: "UI-focused Product Engineer",
  blurb:
    "I design and build clean mobile and web products from idea to launch.",
  resumeUrl: "/resume.pdf",
  location: { city: "Tbilisi", lat: "41.7151° N", long: "44.8271° E" },
};

// ─── SOCIAL LINKS ────────────────────────────────────────────────────────────

export const socialLinks: SocialLink[] = [
  { label: "GitHub", url: "https://github.com/tezogogaladze" },
  { label: "LinkedIn", url: "https://linkedin.com/in/tezogogaladze" },
  { label: "Email", url: "mailto:tezogogaladze@gmail.com" },
];

// ─── PROJECTS ────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    title: "Logis.ge",
    description:
      "Full-stack developer of a trilingual (Georgian, English, Turkish) marketplace for warehouse space across Georgia. Seekers search 13 storage types, from cold storage to open yards; listings show when owners last confirmed free space.",
    url: "https://logis.ge/",
    technologies: [
      "Next.js",
      "React",
      "Payload CMS",
      "Tailwind CSS",
      "i18n",
      "Cloudflare",
    ],
  },
  {
    title: "Skybox Group",
    description:
      "Co-founder of a studio building original casino games, from IP and game math to simulation, for licensed operators. Its debut, Cosmic Buzz, is live on Stake. The studio site runs interactive canvas scenes.",
    url: "https://www.skybox.group/",
    technologies: ["React", "Vite", "Canvas", "Vercel"],
  },
  {
    title: "Cosmic Buzz",
    description:
      "A burst game for Stake where a fruit-fly brain, running on the real FlyWire connectome (7,486 neurons), steers a pixel-art fly through space. Integer Q16.16 math keeps every round bit-identical on any machine.",
    url: "https://stake.com/casino/games/skyboxgroup-cosmic-buzz",
    technologies: [
      "Spiking neural network",
      "FlyWire connectome",
      "Q16.16 fixed-point",
      "Deterministic simulation",
    ],
  },
  {
    title: "NKVTS.NET editor portfolio",
    description:
      "A single-page portfolio for a video editor: in a photoreal CRT room, six TVs play reels on hover and scroll drives a pinned zoom through the center screen. Phones get a lighter version.",
    url: "https://www.nkvts.net/",
    technologies: [
      "React",
      "TypeScript",
      "GSAP",
      "ScrollTrigger",
      "ScrollSmoother",
      "Responsive",
    ],
  },
  {
    title: "LookUpTonight",
    description:
      "A night-sky decision engine that fuses atmospheric data, cloud coverage models, lunar phase calculations, and light pollution mapping into a single computed visibility index, optimizing real-time stargazing decisions through a unified scoring system.",
    url: "https://apps.apple.com/us/app/lookuptonight/id6774391639",
    technologies: ["Flutter", "Dart", "iOS", "OpenWeather"],
  },
  {
    title: "Supra",
    description:
      "Restaurant reservation platform: consumer mobile experience, restaurant-side tablet tooling, and operational dashboards. Emphasis on real-time bookings, availability and table management, approval workflows, and scheduling—built for growth across multiple venues.",
    url: "https://www.supra-booking.com",
    technologies: [
      "Flutter",
      "Firebase",
      "Firestore",
      "Supabase",
      "Railway",
      "Node.js",
      "RBAC",
    ],
  },
];
