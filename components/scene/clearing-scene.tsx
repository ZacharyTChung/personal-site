"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion";
import { SceneLandscape } from "./scene-landscape";
import { Hotspot } from "./hotspot";
import { CampDog } from "./camp-dog";
import { HOTSPOTS, DEPTH } from "./scene-config";
import type { SectionKey } from "./section-keys";

/** SSR-safe media query hook (false until mounted). */
function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);
  return matches;
}

export function ClearingScene({
  onSelect,
}: {
  onSelect?: (k: SectionKey) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotionSafe();
  const isTouch = useMediaQuery("(pointer: coarse)");
  const isNarrow = useMediaQuery("(max-width: 767px)");
  const [hintVisible, setHintVisible] = useState(true);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 45, damping: 28 });
  const sy = useSpring(my, { stiffness: 45, damping: 28 });

  const skyX = useTransform(sx, (v) => v * DEPTH.sky);
  const farX = useTransform(sx, (v) => v * DEPTH.far);
  const midX = useTransform(sx, (v) => v * DEPTH.mid);
  const waterX = useTransform(sx, (v) => v * DEPTH.water);
  const groundX = useTransform(sx, (v) => v * DEPTH.ground);
  const objectsX = useTransform(sx, (v) => v * DEPTH.objects);
  const objectsY = useTransform(sy, (v) => v * 2);
  const sunY = useTransform(sy, (v) => v * 4);

  // single pointer source — only when parallax is wanted
  useEffect(() => {
    if (reduced || isTouch) return;
    const onMove = (e: MouseEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      mx.set((e.clientX - (r.left + r.width / 2)) / r.width);
      my.set((e.clientY - (r.top + r.height / 2)) / r.height);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my, reduced, isTouch]);

  // auto-fade the onboarding hint
  useEffect(() => {
    const t = setTimeout(() => setHintVisible(false), 6000);
    return () => clearTimeout(t);
  }, []);

  const baseSize = isNarrow ? 92 : 122;

  return (
    <>
      <section
        ref={ref}
        id="top"
        className="relative h-[100svh] w-full overflow-hidden"
        onPointerDown={() => setHintVisible(false)}
      >
        <SceneLandscape
          skyX={skyX}
          farX={farX}
          midX={midX}
          waterX={waterX}
          groundX={groundX}
          sunY={sunY}
          animate={!reduced}
        />

        {/* headline */}
        {/* a wash under the headline — at phone widths it sits straight over
            the sun and the clouds */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-[46%] bg-gradient-to-b from-[rgb(var(--c-bg-1)/0.8)] via-[rgb(var(--c-bg-1)/0.34)] to-transparent md:h-[40%] md:from-[rgb(var(--c-bg-1)/0.45)] md:via-transparent"
        />

        <div className="absolute inset-x-5 top-[8%] z-10 text-center md:inset-x-auto md:left-[7%] md:top-[14%] md:max-w-lg md:text-left">
          <h1 className="font-display text-[3rem] font-semibold leading-[0.94] tracking-[-0.03em] text-[#22372f] [text-shadow:0_1px_16px_rgb(255_255_255_/_0.45)] dark:text-[#f2e8d8] dark:[text-shadow:0_1px_16px_rgb(0_0_0_/_0.45)] md:text-[4.25rem]">
            Zachary
            <br />
            Chung
          </h1>
          <p className="mx-auto mt-5 max-w-xs text-[1.0625rem] leading-relaxed text-[#2b4a40] dark:text-[#d8cab4] md:mx-0 md:max-w-md md:text-lg">
            Software engineer in LA, working across engineering and product.
          </p>
        </div>

        {/* interactive objects layer (single parallax plane) */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-10"
          style={{ x: objectsX, y: objectsY }}
        >
          {HOTSPOTS.map((h) => (
            <Hotspot
              key={h.id}
              hotspot={h}
              isMobile={isNarrow}
              reduced={reduced}
              baseSize={baseSize}
              onSelect={onSelect}
            />
          ))}

          {/* camp dog hanging out by the fire */}
          <div
            className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
            style={{
              left: "63%",
              top: "90%",
              width: baseSize * 0.62,
              height: baseSize * 0.62,
            }}
          >
            <CampDog reduced={reduced} />
          </div>

        </motion.div>

        {/* onboarding hint */}
        <div
          className={`pointer-events-none absolute bottom-7 left-1/2 z-20 -translate-x-1/2 rounded-full border border-border bg-card/90 px-4 py-1.5 font-hand text-base text-foreground/70 backdrop-blur-sm transition-opacity duration-500 ${
            hintVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {isTouch ? "tap around to explore" : "click around to explore"}
        </div>

      </section>

    </>
  );
}
