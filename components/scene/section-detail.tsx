"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { SectionKey } from "./section-keys";
import { SECTION_LABELS } from "./section-keys";

/**
 * Click an object in the clearing (or a nav link) and its section opens here as
 * an overlay panel. The content is the existing section components, rendered on
 * the server and passed in via `sections`, so nothing about them has to change.
 */
export function SectionDetail({
  selected,
  sections,
  onClose,
}: {
  selected: SectionKey | null;
  sections: Record<SectionKey, ReactNode>;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  // close on Escape, lock the page scroll, and move focus into the panel
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [selected, onClose]);

  return (
    <AnimatePresence>
      {selected && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto overscroll-contain p-3 md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.12 }}
          onClick={onClose}
          aria-modal="true"
          role="dialog"
          aria-label={SECTION_LABELS[selected]}
        >
          {/* dimmed, blurred backdrop */}
          <div className="panel-backdrop fixed inset-0 -z-10" />

          <motion.div
            ref={panelRef}
            tabIndex={-1}
            className="section-sheet relative my-4 w-full max-w-3xl overflow-hidden outline-none"
            /* The sheet never animates its own opacity. A half-transparent
               panel with the scene showing through its text is unreadable, and
               a spring is slow enough that you notice. The wrapper's short
               fade covers the entry; this only moves. */
            initial={{ y: 26, scale: 0.985 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 16, scale: 0.985 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center text-foreground/40 transition-colors hover:text-foreground"
            >
              <X className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </button>
            {sections[selected]}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
