import Link from "next/link";
import type { CSSProperties } from "react";
import { personalInfo } from "@/data/content";
import SisyphusScene from "./SisyphusScene";
import { ArrowDownIcon, ArrowUpRightIcon, SquareTerminalIcon } from "./icons";

const corner = "absolute z-20 size-8 border-white/30 lg:size-12";

export default function Hero() {
  const { title, blurb, resumeUrl, location } = personalInfo;

  return (
    <section aria-labelledby="hero-title" className="relative min-h-svh overflow-hidden bg-black">
      {/* Live scene on large screens; a static star field below that. */}
      <div className="absolute inset-0 hidden lg:block" aria-hidden="true">
        <SisyphusScene />
      </div>
      <div className="stars-bg absolute inset-0 lg:hidden" aria-hidden="true" />

      {/* Top bar */}
      <header className="absolute inset-x-0 top-0 z-20 border-b border-white/20">
        <div className="container mx-auto flex items-center justify-between px-4 py-3 lg:px-8 lg:py-4">
          <div className="flex items-center gap-2 lg:gap-4">
            <Link href="/" className="flex items-center gap-2 text-white lg:gap-3">
              <SquareTerminalIcon size={20} aria-hidden="true" className="lg:size-6" />
              <span className="sr-only">Home</span>
            </Link>
            <div className="h-3 w-px bg-white/40 lg:h-4" aria-hidden="true" />
            <span className="text-[8px] text-white/60 lg:text-[10px]">PORTFOLIO</span>
          </div>

          <p className="flex items-center gap-3 text-[8px] text-white/60 lg:text-[10px]">
            <span>{location.city.toUpperCase()}</span>
            <span className="hidden size-1 rounded-full bg-white/40 lg:block" aria-hidden="true" />
            <span className="hidden lg:inline">LAT: {location.lat}</span>
            <span className="hidden size-1 rounded-full bg-white/40 lg:block" aria-hidden="true" />
            <span className="hidden lg:inline">LONG: {location.long}</span>
          </p>
        </div>
      </header>

      {/* Frame corners */}
      <div className={`${corner} left-0 top-0 border-l-2 border-t-2`} aria-hidden="true" />
      <div className={`${corner} right-0 top-0 border-r-2 border-t-2`} aria-hidden="true" />
      <div className={`${corner} bottom-[5vh] left-0 border-b-2 border-l-2`} aria-hidden="true" />
      <div className={`${corner} bottom-[5vh] right-0 border-b-2 border-r-2`} aria-hidden="true" />

      {/* Introduction. From lg it stands beside the drawing, level with the top
          of its golden rectangle. The scene draws the plate min(73.7vh, 46vw)
          square, centred 35vw across and 46.8vh down (ART_CENTER and ART_SIZE
          in SisyphusScene.tsx). The rectangle's top is 0.4 plate above that
          centre and its right edge 0.25 plate right of it; the introduction
          starts a sixth of a plate past that edge. */}
      <div
        className="relative z-10 mt-[5vh] flex min-h-svh items-center justify-end pt-16 lg:static lg:block lg:pt-0"
        style={{ "--plate": "min(73.7vh, 46vw)" } as CSSProperties}
      >
        <div className="w-full px-6 lg:absolute lg:top-[calc(46.8vh_-_0.4_*_var(--plate))] lg:left-[calc(35vw_+_0.4167_*_var(--plate))] lg:z-10 lg:w-[min(32rem,calc(65vw_-_0.4167_*_var(--plate)_-_4rem))] lg:px-0">
          <div className="relative max-w-lg">
            {/* Phones get the plate above the introduction. Its
                height cap keeps the buttons clear of the scroll cue on short
                screens (90svh − 400px is what the rest of the hero leaves). */}
            <div
              className="mx-auto mb-8 aspect-square w-full max-w-[min(100%,42svh,calc(90svh_-_400px))] lg:hidden"
              aria-hidden="true"
            >
              <SisyphusScene framing="plate" />
            </div>

            <div className="mb-3 flex items-center gap-2 opacity-60" aria-hidden="true">
              <div className="h-px w-8 bg-white" />
              <span className="text-[10px] tracking-wider text-white">∞</span>
              <div className="h-px flex-1 bg-white" />
            </div>

            <div className="mb-3 hidden gap-1 opacity-40 lg:flex" aria-hidden="true">
              {Array.from({ length: 40 }, (_, i) => (
                <div key={i} className="size-0.5 rounded-full bg-white" />
              ))}
            </div>

            <div className="relative">
              <div className="mb-5 text-xs leading-relaxed text-gray-300/80 lg:mb-6 lg:text-base">
                <h1 id="hero-title" className="inline text-white">
                  {title}.
                </h1>{" "}
                <p className="inline">{blurb}</p>
              </div>
              <div
                className="absolute -left-4 top-1/2 hidden size-3 -translate-y-1/2 border border-white opacity-30 lg:block"
                aria-hidden="true"
              >
                <div className="absolute left-1/2 top-1/2 size-1 -translate-x-1/2 -translate-y-1/2 bg-white" />
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:flex-row lg:gap-4">
              <a
                href="#projects"
                className="group relative border border-white px-5 py-3 text-center text-xs text-white transition-all duration-200 hover:bg-white hover:text-black lg:px-6 lg:py-2.5 lg:text-sm"
              >
                <span
                  className="absolute -left-1 -top-1 hidden size-2 border-l border-t border-white opacity-0 transition-opacity group-hover:opacity-100 lg:block"
                  aria-hidden="true"
                />
                <span
                  className="absolute -bottom-1 -right-1 hidden size-2 border-b border-r border-white opacity-0 transition-opacity group-hover:opacity-100 lg:block"
                  aria-hidden="true"
                />
                VIEW PROJECTS
              </a>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-white px-5 py-3 text-xs text-white transition-all duration-200 hover:bg-white hover:text-black lg:px-6 lg:py-2.5 lg:text-sm"
              >
                RÉSUMÉ
                <ArrowUpRightIcon size={14} />
                <span className="sr-only">(PDF, opens in a new tab)</span>
              </a>
            </div>

            <div className="mt-6 hidden items-center gap-2 opacity-40 lg:flex" aria-hidden="true">
              <span className="text-[9px] text-white">∞</span>
              <div className="h-px flex-1 bg-white" />
              <span className="text-[9px] text-white">SISYPHUS · Φ 1.618</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue. The scene's dots end at the top of its 2.5rem row
          (SCROLL_CUE_PX in SisyphusScene.tsx). */}
      <div className="absolute inset-x-0 bottom-[5vh] z-20">
        <div className="container mx-auto flex justify-end px-4 lg:px-8">
          <a
            href="#projects"
            className="flex min-h-10 items-center gap-2 text-[10px] tracking-wider text-white/50 transition-colors hover:text-white lg:text-[11px]"
          >
            <span className="hidden lg:inline">SCROLL</span>
            <span className="flex gap-1" aria-hidden="true">
              <span className="size-1 rounded-full bg-white/60 motion-safe:animate-pulse" />
              <span className="size-1 rounded-full bg-white/40 [animation-delay:0.2s] motion-safe:animate-pulse" />
              <span className="size-1 rounded-full bg-white/20 [animation-delay:0.4s] motion-safe:animate-pulse" />
            </span>
            <ArrowDownIcon size={10} />
            <span className="sr-only lg:hidden">Scroll to projects</span>
          </a>
        </div>
      </div>
    </section>
  );
}
