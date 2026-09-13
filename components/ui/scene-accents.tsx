import type { FC, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ObjectSVG = FC<{ className?: string }>;

/**
 * A ruled line with a little wander in it. A 1px CSS border is perfectly
 * straight and perfectly boring; this is drawn as a path so it reads like it
 * was pulled across the page with a pen.
 */
export function InkRule({
  className,
  accent = "--c-fg",
  opacity = 0.28,
}: {
  className?: string;
  accent?: string;
  opacity?: number;
}) {
  return (
    <svg
      viewBox="0 0 600 6"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("h-[6px] w-full", className)}
    >
      <path
        d="M1 3.6 C 74 2.1, 128 4.4, 212 3 S 366 4.8, 448 2.7 S 552 4.2, 599 3.1"
        fill="none"
        stroke={`rgb(var(${accent}))`}
        strokeOpacity={opacity}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * The heading for a section panel.
 *
 * The object you clicked in the clearing is drawn at full colour and sitting
 * on the page — no chip, no pastel tile, no drop shadow. `note` is a margin
 * note in the handwritten face: use it only when it says something the title
 * doesn't already say, never to repeat the title in lowercase.
 */
export function SectionHead({
  object: Object,
  title,
  note,
  accent = "--c-warm-1",
  children,
}: {
  object?: ObjectSVG;
  title: ReactNode;
  note?: ReactNode;
  accent?: string;
  /** optional lead paragraph, set beneath the rule */
  children?: ReactNode;
}) {
  return (
    <header className="relative">
      <div className="flex items-end gap-4 md:gap-5">
        {Object && (
          <Object className="h-[3.75rem] w-[3.75rem] shrink-0 -rotate-6 md:h-[4.5rem] md:w-[4.5rem]" />
        )}
        <div className="min-w-0 flex-1">
          {note && (
            <p
              className="font-hand text-[1.05rem] leading-none"
              style={{ color: `rgb(var(${accent}))` }}
            >
              {note}
            </p>
          )}
          <h2 className="mt-1.5 font-display text-[1.9rem] font-semibold leading-[1.02] tracking-[-0.015em] text-foreground md:text-[2.6rem]">
            {title}
          </h2>
        </div>
      </div>
      <InkRule className="mt-4" accent={accent} opacity={0.45} />
      {children && (
        <div className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
          {children}
        </div>
      )}
    </header>
  );
}

/**
 * A small margin label for a group inside a section — set in the handwritten
 * face, hanging to the left of the content the way an annotation would.
 */
export function MarginNote({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-hand text-lg lowercase leading-none text-[rgb(var(--c-warm-1))]",
        className,
      )}
    >
      {children}
    </p>
  );
}
