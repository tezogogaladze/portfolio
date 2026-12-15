// ─── SITE CONTENT ───────────────────────────────────────────────────────────
// Types are exported so you can reuse them across components.

export type Experience = {
  dateRange: string;
  title: string;
  company: string;
  companyUrl: string;
  description: string;
  technologies: string[];
};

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
  icon: "github" | "linkedin" | "email";
};

export type NavItem = {
  label: string;
  href: string;
};

// ─── PERSONAL INFO ───────────────────────────────────────────────────────────

export const personalInfo = {
  name: "Tezo Gogaladze",
  title: "UI-focused Product Engineer",
  blurb:
    "I design and build clean mobile and web products from idea to launch.",
};

// ─── NAVIGATION ──────────────────────────────────────────────────────────────

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
];

// ─── SOCIAL LINKS ────────────────────────────────────────────────────────────

export const socialLinks: SocialLink[] = [
  { label: "GitHub", url: "https://github.com/tezogogaladze", icon: "github" },
  { label: "LinkedIn", url: "https://linkedin.com/in/tezogogaladze", icon: "linkedin" },
  { label: "Email", url: "mailto:tezogogaladze@gmail.com", icon: "email" },
];

// ─── ABOUT ───────────────────────────────────────────────────────────────────

export const aboutParagraphs: string[] = [
  "I love building things that solve real problems.",
  "I care deeply about my craft. The aesthetic of the interface, the smoothness of the experience, the small product decisions, the system behind the interface, and the moment when a rough idea finally becomes alive.",
  "I focus on apps, websites, and business systems that need more than just good-looking screens. My work combines frontend development, backend integration, and product thinking: clear flows, structured data, reliable APIs, and interfaces that are easy to use in real conditions.",
  "I work mainly with Flutter, React, TypeScript, and Firebase, building cross-platform apps, admin panels, booking systems, and operational tools. I care about how a product feels, how it behaves, and how easy it is to maintain after launch.",
  "My strength is bridging the gap between design and engineering. I can take a rough idea, define the structure, map the user flow, design the interface, connect the backend, and ship a usable MVP.",
];

// ─── EXPERIENCE ──────────────────────────────────────────────────────────────

export const experiences: Experience[] = [
  {
    dateRange: "2024 — 2026",
    title: "Frontend Engineer (React / TypeScript)",
    company: "Scalefocus",
    companyUrl: "https://www.scalefocus.com",
    description:
      "Worked on outsourced projects for small-to-mid European products. Built React and TypeScript interfaces for operational workflows with reusable MUI-based components, integrated REST APIs, and handled form-heavy logic with a focus on usability, stability, and performance. Improved efficiency of internal tools used daily by non-technical users and delivered features end-to-end with minimal supervision.",
    technologies: [
      "React",
      "TypeScript",
      "MUI",
      "REST APIs",
      "JavaScript",
    ],
  },
  {
    dateRange: "2021 — 2024",
    title: "Junior Developer (React / JavaScript)",
    company: "Exadel",
    companyUrl: "https://www.exadel.com",
    description:
      "Contributed to internal tools and client features on the Eastern Europe remote team. Built UI with React, integrated REST APIs, handled data rendering, and fixed bugs while improving existing frontend logic. Worked through structured development workflows with Git, pull requests, and code reviews and shipped initial production features.",
    technologies: [
      "React",
      "JavaScript",
      "REST APIs",
      "Git",
    ],
  },
  {
    dateRange: "2017 — 2021",
    title: "IT Specialist",
    company: "Private company",
    companyUrl: "https://youtu.be/dQw4w9WgXcQ",
    description:
      "Hands-on generalist role covering infrastructure, support, and early development in Tbilisi. Managed internal systems, devices, and networks; built small websites and tools; and resolved technical issues across departments.",
    technologies: ["Networking", "JavaScript", "Web", "IT"],
  },
];

// ─── PROJECTS ────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    title: "Logis.ge",
    description:
      "Full-stack developer of a trilingual (Georgian, English, Turkish) marketplace for renting warehouse and storage space across Georgia. Seekers search 13 storage types, from small units and cold storage to open yards, by district, region, and area, then contact owners directly by phone, WhatsApp, or a message from the listing. Owners post their own warehouses and confirm free space each month, so every listing shows its last-confirmed date alongside specs like ceiling height, loading docks, and price per m² or for the whole space.",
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
      "Co-founder of a game development studio that builds original casino games end to end, from IP and game math to simulation, and supplies them to licensed operators. Skybox is a content supplier, not an operator: operators run each title under their own licenses. Its debut, Cosmic Buzz, is live on Stake. The studio site is built in React and Vite, with interactive canvas scenes.",
    url: "https://www.skybox.group/",
    technologies: ["React", "Vite", "Canvas", "Vercel"],
  },
  {
    title: "Cosmic Buzz",
    description:
      "A burst game built for Stake, where a simulated fruit-fly brain steers a pixel-art fly through space, shooting monsters and asteroids to spill fruit while cosmic features multiply, square, or halve the return. The brain is a leaky integrate-and-fire model running over the real FlyWire connectome (7,486 neurons, 144,677 connections) in integer Q16.16 fixed-point, with no floating point and a lookup table for every nonlinearity, so each round is bit-identical on any machine. Rounds are simulated and archived before release, then replayed exactly in the browser across three modes: Standard, Safe Orbit, and Singularity.",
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
      "A single-page portfolio for a video editor built with React, TypeScript, and GSAP (ScrollTrigger + ScrollSmoother). The hero is a photoreal CRT room where six TVs play reels on hover and scroll drives a pinned zoom through the center screen into the content below. Desktop gets the full interactive experience; mobile uses a lighter path with the same content, including horizontal process scroll, featured project embeds, and section navigation without sacrificing performance.",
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
