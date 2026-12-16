import { personalInfo, socialLinks } from "@/data/content";
import { ArrowUpIcon, ArrowUpRightIcon } from "./icons";

const credit =
  "text-white/70 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white";

function Credit({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} className={credit} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function Footer() {
  const links = [...socialLinks, { label: "Résumé", url: personalInfo.resumeUrl }];

  return (
    <footer className="relative border-t border-white/20 bg-black">
      <div className="container mx-auto grid gap-10 px-6 pb-16 pt-12 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-20 lg:pt-16">
        <p className="max-w-[60ch] text-xs leading-relaxed text-white/50 lg:col-span-7">
          Loosely designed in <Credit href="https://www.figma.com/">Figma</Credit> and coded in{" "}
          <Credit href="https://code.visualstudio.com/">Visual Studio Code</Credit> with responsible use of{" "}
          <Credit href="https://claude.com/">Claude</Credit>. Built with{" "}
          <Credit href="https://nextjs.org/">Next.js</Credit> and{" "}
          <Credit href="https://tailwindcss.com/">Tailwind CSS</Credit>, deployed with{" "}
          <Credit href="https://vercel.com/">Vercel</Credit>. All text is set in the{" "}
          <Credit href="https://vercel.com/font">Geist Mono</Credit> typeface.
        </p>

        <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
          <ul className="flex flex-wrap gap-x-6 text-[10px] uppercase tracking-wider text-white/60 lg:text-[11px]">
            {links.map((link) => {
              const external = !link.url.startsWith("mailto:");
              return (
                <li key={link.label}>
                  <a
                    href={link.url}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex min-h-10 items-center gap-1 transition-colors hover:text-white"
                  >
                    {link.label}
                    {external ? (
                      <>
                        <ArrowUpRightIcon size={10} />
                        <span className="sr-only">(opens in a new tab)</span>
                      </>
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="#top"
            className="inline-flex min-h-10 items-center gap-1.5 self-start text-[10px] uppercase tracking-wider text-white/50 transition-colors hover:text-white lg:self-end lg:text-[11px]"
          >
            Back to top
            <ArrowUpIcon size={10} />
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 size-8 border-b-2 border-l-2 border-white/30 lg:size-12" aria-hidden="true" />
      <div className="absolute bottom-0 right-0 size-8 border-b-2 border-r-2 border-white/30 lg:size-12" aria-hidden="true" />
    </footer>
  );
}
