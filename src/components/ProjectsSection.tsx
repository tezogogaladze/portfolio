import Image from "next/image";
import { projects, type Project } from "@/data/content";
import { ArrowUpRightIcon } from "./icons";

const tick = "pointer-events-none absolute hidden size-2 border-white group-hover:block group-focus-within:block";

function ProjectRow({ project }: { project: Project }) {
  return (
    <li className="group relative border-b border-white/20">
      <span className={`${tick} -left-px -top-px border-l border-t`} aria-hidden="true" />
      <span className={`${tick} -bottom-px -right-px border-b border-r`} aria-hidden="true" />

      <div className="grid gap-y-4 py-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:py-10">
        <h3 className="text-base font-bold uppercase leading-snug tracking-[0.08em] text-white lg:col-span-5 lg:text-xl">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            <span className="-mx-1 box-decoration-clone px-1 group-focus-within:bg-white group-focus-within:text-black group-hover:bg-white group-hover:text-black">
              {project.title}
            </span>
            <ArrowUpRightIcon size={16} className="ml-2 inline-block align-[-2px]" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </h3>

        <p className="max-w-[65ch] text-sm leading-relaxed text-white/60 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
          {project.description}
        </p>

        <div className="lg:col-span-5 lg:row-start-2 lg:flex lg:flex-col lg:items-start">
          <ul
            className="flex flex-wrap gap-y-1 text-[10px] uppercase tracking-wider text-white/50 lg:text-[11px]"
            aria-label="Technologies used"
          >
            {project.technologies.map((tech) => (
              <li key={tech} className="after:mx-2 after:text-white/25 after:content-['/'] last:after:content-none">
                {tech}
              </li>
            ))}
          </ul>
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 mt-2 inline-flex min-h-10 items-center gap-1.5 text-[10px] uppercase tracking-wider text-white/60 transition-colors hover:text-white lg:text-[11px]"
            >
              Source
              <ArrowUpRightIcon size={10} />
              <span className="sr-only">for {project.title} on GitHub (opens in a new tab)</span>
            </a>
          ) : null}
          {/* The banner closes the entry, as a signature closes a forum post. */}
          {project.banner ? (
            <div className="mt-6 w-full lg:mt-auto lg:pt-6">
              <Image
                src={project.banner.src}
                alt={project.banner.alt}
                sizes="(min-width: 1536px) 595px, (min-width: 1024px) 38vw, calc(100vw - 3rem)"
                className="h-auto w-full"
              />
            </div>
          ) : null}
        </div>
      </div>
    </li>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative bg-black">
      <div className="container mx-auto px-6 py-20 lg:px-8 lg:py-32">
        <div className="mb-6 flex items-start gap-3 lg:mb-8">
          <h2
            id="projects-title"
            className="text-2xl font-bold uppercase leading-tight tracking-[0.1em] text-white lg:text-4xl"
          >
            Featured projects
          </h2>
          <span className="mt-0.5 text-[10px] text-white/50 lg:mt-1 lg:text-xs" aria-hidden="true">
            {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        <div className="flex items-center gap-2 opacity-60" aria-hidden="true">
          <div className="h-px w-8 bg-white" />
          <span className="text-[10px] tracking-wider text-white">∞</span>
          <div className="h-px flex-1 bg-white" />
        </div>

        <ol>
          {projects.map((project) => (
            <ProjectRow key={project.title} project={project} />
          ))}
        </ol>
      </div>
    </section>
  );
}
