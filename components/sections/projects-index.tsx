import { ArrowUpRight, Github, Plus } from "lucide-react";
import type { Project } from "@/lib/github";
import { LaptopLogSVG } from "@/components/scene/scene-objects";
import { SectionHead } from "@/components/ui/scene-accents";

/**
 * Projects as an index: one row per project, all of them visible at once.
 * Each row opens in place (a native <details>, so it works without JS) to show
 * what I did and how. This replaced a two-up card carousel, which hid most of
 * the work behind arrows and made every project look the same shape.
 */
export function ProjectsIndex({ projects }: { projects: Project[] }) {
  return (
    <section
      id="projects"
      className="relative px-6 py-10 text-foreground md:px-10 md:py-12"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHead
          section="projects"
          object={LaptopLogSVG}
          title="Things I've built"
          accent="--c-pop-violet"
        >
          <p className="text-[0.95rem]">
            Open a row for what I did and how.
          </p>
        </SectionHead>

        <div className="mt-6 hidden grid-cols-[2.25rem_5.5rem_1fr_1.25rem] gap-x-4 pb-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground/80 sm:grid">
          <span>No.</span>
          <span>Started</span>
          <span>Project</span>
          <span />
        </div>

        <ol className="mt-6 border-t border-foreground/15 sm:mt-0">
          {projects.map((p, i) => (
            <li key={p.slug} className="border-b border-foreground/15">
              <details className="project-row group">
                <summary className="grid cursor-pointer list-none grid-cols-[2.25rem_1fr_1.25rem] items-baseline gap-x-4 py-4 transition-colors hover:bg-foreground/[0.03] sm:grid-cols-[2.25rem_5.5rem_1fr_1.25rem] [&::-webkit-details-marker]:hidden">
                  <span className="font-mono text-[12px] tabular-nums text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="hidden font-mono text-[12px] tabular-nums text-muted-foreground sm:block">
                    {p.when}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[1.3rem] font-semibold leading-tight text-foreground">
                      {p.title}
                    </span>
                    <span className="mt-0.5 block text-[0.9rem] text-muted-foreground">
                      {p.kind}
                    </span>
                    <span className="mt-1 block font-mono text-[11px] text-muted-foreground sm:hidden">
                      {p.when}
                    </span>
                  </span>
                  <Plus
                    aria-hidden="true"
                    className="h-4 w-4 self-center text-muted-foreground transition-transform duration-200 group-open:rotate-45"
                  />
                </summary>

                <div className="grid grid-cols-[2.25rem_1fr] gap-x-4 pb-7 pt-1 sm:grid-cols-[2.25rem_5.5rem_1fr_1.25rem]">
                  <div className="col-start-2 sm:col-start-3">
                    {p.award && (
                      <p className="mb-3 font-mono text-[11.5px] uppercase leading-relaxed tracking-[0.08em] text-[rgb(var(--c-warm-1))]">
                        {p.award}
                      </p>
                    )}
                    <p className="text-[0.975rem] leading-[1.7] text-foreground">
                      {p.description}
                    </p>

                    {p.highlights && (
                      <ul className="mt-4 space-y-2.5">
                        {p.highlights.map((h) => (
                          <li
                            key={h}
                            className="grid grid-cols-[0.9rem_1fr] text-[0.9rem] leading-[1.65] text-foreground/85"
                          >
                            <span aria-hidden="true" className="text-muted-foreground">
                              -
                            </span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <p className="mt-5 font-mono text-[11px] leading-relaxed text-muted-foreground">
                      {p.tags.join("  /  ")}
                    </p>

                    {(p.href || p.repo) && (
                      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                        {p.href && (
                          <a
                            href={p.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
                          >
                            {p.hrefLabel ?? "Live"}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {p.repo && (
                          <a
                            href={p.repo}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
                          >
                            <Github className="h-3.5 w-3.5" />
                            Code
                          </a>
                        )}
                        {p.stars > 0 && (
                          <span className="font-mono text-[11px] text-muted-foreground">
                            {p.stars} stars
                          </span>
                        )}
                      </div>
                    )}
                    {!p.repo && (
                      <p className="mt-3 font-mono text-[11px] text-muted-foreground">
                        Private repo
                      </p>
                    )}
                  </div>
                </div>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
