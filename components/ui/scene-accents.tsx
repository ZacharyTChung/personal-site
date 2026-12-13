import type { FC, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { NAV_ORDER, type SectionKey } from "@/components/scene/section-keys";

type ObjectSVG = FC<{ className?: string }>;

/**
 * The heading for a section panel.
 *
 * Every panel reads as one page of the same index: a small mono line with the
 * section's number, the title, then a plain rule. The object you clicked in the
 * clearing sits to the right, small, as a reminder of where you came from.
 * `note` is a handwritten margin note. Use it only when it adds something the
 * title doesn't say.
 */
export function SectionHead({
  section,
  object: Object,
  title,
  note,
  accent = "--c-warm-1",
  children,
}: {
  section?: SectionKey;
  object?: ObjectSVG;
  title: ReactNode;
  note?: ReactNode;
  accent?: string;
  /** optional lead paragraph, set beneath the rule */
  children?: ReactNode;
}) {
  const n = section ? NAV_ORDER.indexOf(section) + 1 : 0;
  return (
    <header className="relative">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          {n > 0 && (
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              <span style={{ color: `rgb(var(${accent}))` }}>
                {String(n).padStart(2, "0")}
              </span>
              <span className="mx-2 opacity-40">/</span>
              {NAV_ORDER.length.toString().padStart(2, "0")}
            </p>
          )}
          <h2 className="mt-2 font-display text-[2rem] font-semibold leading-[1.02] tracking-[-0.02em] text-foreground md:text-[2.75rem]">
            {title}
          </h2>
          {note && (
            <p
              className="mt-2 -rotate-1 font-hand text-[1.1rem] leading-none"
              style={{ color: `rgb(var(${accent}))` }}
            >
              {note}
            </p>
          )}
        </div>
        {Object && (
          <Object className="h-12 w-12 shrink-0 -rotate-6 opacity-90 md:h-14 md:w-14" />
        )}
      </div>
      <div className="mt-5 h-px w-full bg-foreground/15" />
      {children && (
        <div className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
          {children}
        </div>
      )}
    </header>
  );
}

/** A small mono label, used for the left column of a row and for group names. */
export function Label({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-mono text-[11px] uppercase leading-snug tracking-[0.12em] text-muted-foreground",
        className,
      )}
    >
      {children}
    </p>
  );
}
