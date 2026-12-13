"use client";

import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  NAV_ORDER,
  SECTION_LABELS,
  type SectionKey,
} from "@/components/scene/section-keys";

const SOCIALS = [
  { href: "https://github.com/ZacharyTChung", label: "GitHub", Icon: Github },
  {
    href: "https://www.linkedin.com/in/zachary-chung-07012a319",
    label: "LinkedIn",
    Icon: Linkedin,
  },
];

/**
 * A thin bar at the top for identity and off-site links, and an index down the
 * right edge for the sections.
 *
 * The index is set as a list of names with a tick against each, the way a
 * contents list runs down the edge of a field guide. It sits where the journey
 * progress dots used to: those were seven unlabelled dots that said far less
 * than ten named sections do, so the rail carries the names instead.
 */
export function Nav({ onSelect }: { onSelect?: (k: SectionKey) => void }) {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-4 px-5 py-4 md:px-7">
        <Link
          href="#top"
          className="shrink-0 whitespace-nowrap font-display text-[1.05rem] font-semibold uppercase tracking-[0.08em] text-foreground/90 transition-colors hover:text-foreground md:text-[1.2rem]"
        >
          Zachary Chung
        </Link>

        <div className="flex items-center gap-1.5">
          {SOCIALS.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="hidden h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground sm:flex"
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          ))}
          <ThemeToggle />
          <button
            type="button"
            onClick={() => onSelect?.("contact")}
            className="whitespace-nowrap rounded-full border border-[rgb(var(--c-warm-1)/0.5)] px-4 py-1.5 text-[13px] leading-none text-[rgb(var(--c-warm-1))] transition-colors hover:bg-[rgb(var(--c-warm-1)/0.12)]"
          >
            Contact
          </button>
        </div>
      </header>

      {/* the index, desktop */}
      <nav
        aria-label="Sections"
        className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 pr-5 md:block lg:pr-7"
      >
        <ul className="flex flex-col items-end gap-[3px]">
          {NAV_ORDER.map((key, i) => (
            <li key={key} className="w-full">
              <button
                type="button"
                onClick={() => onSelect?.(key)}
                className="group flex w-full items-center justify-end gap-2.5 py-[3px] text-right"
              >
                <span className="text-[13px] leading-none text-foreground transition-colors group-hover:text-[rgb(var(--c-warm-1))]">
                  {SECTION_LABELS[key]}
                </span>
                <span
                  aria-hidden="true"
                  className="w-5 font-mono text-[10.5px] tabular-nums leading-none text-foreground/55 transition-colors group-hover:text-[rgb(var(--c-warm-1))]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

/**
 * The same index as a plain list, for phones. The rail would cover a third of
 * a portrait screen, so on small viewports the sections sit under the scene
 * instead. Also the reduced-motion and no-WebGL path's only way around.
 */
export function SectionIndexList({
  onSelect,
}: {
  onSelect?: (k: SectionKey) => void;
}) {
  return (
    <nav
      aria-label="Sections"
      className="border-t border-border bg-background px-5 py-5 md:hidden"
    >
      <ul className="grid grid-cols-2 gap-x-4">
        {NAV_ORDER.map((key, i) => (
          <li key={key}>
            <button
              type="button"
              onClick={() => onSelect?.(key)}
              className="flex w-full items-center gap-2.5 border-b border-border/60 py-2.5 text-left"
            >
              <span
                aria-hidden="true"
                className="w-5 shrink-0 font-mono text-[11px] tabular-nums text-[rgb(var(--c-warm-1))]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-sm text-foreground/95">
                {SECTION_LABELS[key]}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
