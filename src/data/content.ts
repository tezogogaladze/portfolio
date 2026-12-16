// ─── SITE CONTENT ───────────────────────────────────────────────────────────
// Types are exported so you can reuse them across components.

import type { StaticImageData } from "next/image";
import cosmicBuzzBanner from "@/assets/banners/cosmic-buzz.jpg";
import logisBanner from "@/assets/banners/logis.jpg";
import nkvtsBanner from "@/assets/banners/nkvts.jpg";
import skyboxBanner from "@/assets/banners/skybox.jpg";

export type Project = {
  title: string;
  description: string;
  /** Primary link (live app, store, or demo). */
  url: string;
  /** Optional source repository. */
  repoUrl?: string;
  technologies: string[];
  /** Optional 8:1 banner in the style of an old forum signature. */
  banner?: { src: StaticImageData; alt: string };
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
    banner: {
      src: logisBanner,
      alt: "Logis.ge banner: the logo beside a map of Georgia with location pins and a warehouse, captioned “Warehouses • საქართველო”.",
    },
  },
  {
    title: "Skybox Group",
    description:
      "Co-founder of a game development studio that builds original casino games end to end, from IP and game math to simulation, and supplies them to licensed operators. Skybox is a content supplier, not an operator: operators run each title under their own licenses. Its debut, Cosmic Buzz, is live on Stake. The studio site is built in React and Vite, with interactive canvas scenes.",
    url: "https://www.skybox.group/",
    technologies: ["React", "Vite", "Canvas", "Vercel"],
    banner: {
      src: skyboxBanner,
      alt: "Skybox banner: “Skybox #001, debut: Cosmic Buzz” over clouds, bubbles and dice.",
    },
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
    banner: {
      src: cosmicBuzzBanner,
      alt: "Cosmic Buzz banner: a pixel-art fruit fly beside a ringed planet, captioned “A fruit fly brain, loose in a simulated universe”.",
    },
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
    banner: {
      src: nkvtsBanner,
      alt: "NKVTS.NET banner: a ukiyo-e landscape with a straw hill of coins, a pagoda, cherry blossom and a stone tower under a red sun.",
    },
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
