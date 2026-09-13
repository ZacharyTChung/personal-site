"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, Star } from "lucide-react";
import type { Project } from "@/lib/github";
import { LaptopLogSVG } from "@/components/scene/scene-objects";
import { SectionHead } from "@/components/ui/scene-accents";

const LANG_COLORS: Record<string, string> = {
  Python: "#3776ab",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  "C++": "#f34b7d",
  Swift: "#f05138",
  Java: "#b07219",
  Go: "#00add8",
  Rust: "#dea584",
};

export function ProjectsCarousel({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(1);

  useEffect(() => {
    // the section always renders inside the ~3xl detail panel, so two
    // cards is the most that fits comfortably
    const update = () => setVisible(window.innerWidth >= 768 ? 2 : 1);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = Math.max(0, projects.length - visible);
  const safeIndex = Math.min(index, maxIndex);
  const canPrev = safeIndex > 0;
  const canNext = safeIndex < maxIndex;

  return (
    <section
      id="projects"
      className="relative px-6 py-10 text-foreground md:px-10 md:py-12"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHead
          object={LaptopLogSVG}
          title="Things I've built"
          accent="--c-pop-violet"
        >
          <p className="text-[0.95rem]">
            Descriptions and stats sync from GitHub.
          </p>
        </SectionHead>

        <div className="relative mt-8">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${(safeIndex * 100) / visible}%)`,
              }}
            >
              {projects.map((p) => (
                <div
                  key={p.slug}
                  className="shrink-0 px-1.5 md:px-2"
                  style={{ width: `${100 / visible}%` }}
                >
                  <article className="flex h-full flex-col overflow-hidden rounded-md border border-border bg-card">
                    {/* a colour tab, the way a divider tab marks a section in
                        a binder — not a generated gradient "cover" */}
                    <div
                      className="h-2 w-full shrink-0"
                      style={{ background: p.gradient }}
                      aria-hidden="true"
                    />

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <h3 className="font-display text-[1.25rem] font-semibold leading-snug text-foreground">
                          {p.title}
                        </h3>
                        {p.role && (
                          <span className="whitespace-nowrap font-hand text-base leading-none text-[rgb(var(--c-warm-1))]">
                            {p.role.toLowerCase()}
                          </span>
                        )}
                      </div>

                      {/* live meta row */}
                      <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-muted-foreground">
                        {p.language && (
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{
                                background:
                                  LANG_COLORS[p.language] ?? "#9aa0a6",
                              }}
                            />
                            {p.language}
                          </span>
                        )}
                        {p.stars > 0 && (
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3 w-3" /> {p.stars}
                          </span>
                        )}
                        {p.date && <span>{p.date}</span>}
                      </p>

                      {p.award && (
                        <p className="mt-3 border-l-2 border-[rgb(var(--c-warm-1)/0.6)] pl-3 font-hand text-base leading-snug text-[rgb(var(--c-warm-1))]">
                          {p.award}
                        </p>
                      )}

                      <p className="mt-3 text-[0.9375rem] leading-[1.7] text-foreground">
                        {p.description}
                      </p>

                      {p.highlights && (
                        <ul className="mt-3 space-y-2">
                          {p.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex gap-2.5 text-[13px] leading-[1.65] text-muted-foreground"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-[0.75em] h-px w-2.5 shrink-0 bg-foreground/30"
                              />
                              <span className="min-w-0">{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <p className="mt-auto pt-4 text-[12px] leading-relaxed text-muted-foreground/80">
                        {p.tags.join(" · ")}
                      </p>

                      <div className="mt-3 flex items-center gap-4 border-t border-border/70 pt-3 text-sm text-muted-foreground">
                        {p.href && (
                          <Link
                            href={p.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
                          >
                            {p.hrefLabel ?? "Live"}{" "}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        )}
                        {p.repo && (
                          <Link
                            href={p.repo}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
                          >
                            <Github className="h-3.5 w-3.5" /> Code
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Controls sit under the cards. They used to float on top of them,
            which was fine when each card had a tall image header and covers
            body text now that it doesn't. */}
        <div className="mt-5 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous projects"
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={!canPrev}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition hover:border-[rgb(var(--c-warm-1)/0.6)] disabled:cursor-not-allowed disabled:opacity-25"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  i === safeIndex
                    ? "w-5 bg-foreground/60"
                    : "w-1.5 bg-foreground/20"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next projects"
            onClick={() => setIndex((i) => Math.min(maxIndex, i + 1))}
            disabled={!canNext}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition hover:border-[rgb(var(--c-warm-1)/0.6)] disabled:cursor-not-allowed disabled:opacity-25"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
