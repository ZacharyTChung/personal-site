"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowDown } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion";
import { ClearingScene } from "./clearing-scene";
import type { SectionKey } from "./section-keys";

const Clearing3D = dynamic(() => import("./clearing-3d"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (c.getContext("webgl") || c.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

// number of camera stops along the journey (matches WAYPOINTS in clearing-3d)
const STOPS = 7;
// scroll height (in svh) allotted to each stop
const STOP_VH = 62;

export function ClearingHero({
  onSelect,
  paused = false,
}: {
  onSelect?: (k: SectionKey) => void;
  /** true while a section panel is open, so the scene can stop rendering */
  paused?: boolean;
}) {
  const reduced = useReducedMotionSafe();
  const [mounted, setMounted] = useState(false);
  const [use3D, setUse3D] = useState(false);
  const [night, setNight] = useState(false);

  useEffect(() => {
    // capability check has to wait for the client; the server can't probe WebGL
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const small =
      window.matchMedia("(max-width: 767px)").matches ||
      window.matchMedia("(pointer: coarse)").matches;
    setUse3D(!small && !reduced && hasWebGL());

    const update = () =>
      setNight(document.documentElement.classList.contains("dark"));
    update();
    const obs = new MutationObserver(update);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => obs.disconnect();
  }, [reduced]);

  // First paint (before we know the device) shows a neutral sky placeholder
  // that matches the 3D sky + headline, so desktop never flashes the old 2D
  // scene before the 3D world mounts.
  if (!mounted) {
    return <HeroPlaceholder />;
  }
  // small screens / reduced-motion / no WebGL → the illustrated 2D scene
  if (!use3D) {
    return <ClearingScene onSelect={onSelect} />;
  }
  return <Journey night={night} onSelect={onSelect} paused={paused} />;
}


/**
 * The opening name block. One component, used by the placeholder and the live
 * journey so the swap between them is invisible. Deliberately undecorated:
 * sparkles and squiggles around a headline are the fastest way to make a page
 * look like it was assembled rather than designed.
 */
function Intro() {
  return (
    <>
      <h1 className="font-display text-[3.25rem] font-semibold leading-[0.94] tracking-[-0.03em] text-[#22372f] [text-shadow:0_1px_16px_rgb(255_255_255_/_0.45)] dark:text-[#f2e8d8] dark:[text-shadow:0_1px_16px_rgb(0_0_0_/_0.45)] md:text-[4.75rem]">
        Zachary
        <br />
        Chung
      </h1>
      <p className="mx-auto mt-5 max-w-sm text-[1.0625rem] leading-relaxed text-[#2b4a40] [text-shadow:0_1px_10px_rgb(255_255_255_/_0.45)] dark:text-[#d8cab4] dark:[text-shadow:0_1px_10px_rgb(0_0_0_/_0.45)] md:mx-0 md:max-w-md md:text-lg">
        Software engineer in LA, working across engineering and product.
      </p>
    </>
  );
}

/** Matches the 3D scene's sky colour and headline so the swap is seamless. */
function HeroPlaceholder() {
  return (
    <section
      id="top"
      className="relative h-[100svh] w-full overflow-hidden bg-[#bfe6f3] dark:bg-[#241d22]"
    >
      <div className="absolute inset-x-5 top-[11%] z-10 text-center md:inset-x-auto md:left-[6%] md:top-[17%] md:max-w-xl md:text-left">
        <Intro />
      </div>
    </section>
  );
}

function Journey({
  night,
  onSelect,
  paused,
}: {
  night: boolean;
  onSelect?: (k: SectionKey) => void;
  paused?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  // the intro headline + hint only live at the very top of the journey
  const introOpacity = useTransform(scrollYProgress, [0, 0.07, 0.13], [1, 1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.13], [0, -40]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative"
      style={{ height: `${STOPS * STOP_VH}svh` }}
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <Clearing3D night={night} progress={scrollYProgress} onSelect={onSelect} paused={paused} />

        {/* Scrims for the UI, not for the scene. Each one is a narrow band
            under a specific piece of text: the world itself stays clear. */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-28 bg-gradient-to-b from-[rgb(var(--c-bg-1)/0.5)] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-24 bg-gradient-to-t from-[rgb(var(--c-bg-1)/0.38)] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 left-0 z-[5] hidden w-[36%] bg-gradient-to-r from-[rgb(var(--c-bg-1)/0.34)] to-transparent md:block" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-[5] hidden w-[15%] bg-gradient-to-l from-[rgb(var(--c-bg-1)/0.5)] to-transparent md:block" />

        {/* intro headline */}
        <motion.div
          style={{ opacity: paused ? 0 : introOpacity, y: introY }}
          className="absolute inset-x-5 top-[11%] z-10 text-center md:inset-x-auto md:left-[6%] md:top-[17%] md:max-w-xl md:text-left"
        >
          <Intro />
        </motion.div>

        {/* persistent "everything is clickable" hint */}
        <motion.div
          style={{ opacity: paused ? 0 : introOpacity }}
          className="pointer-events-none absolute bottom-7 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-[rgb(var(--c-fg)/0.1)] bg-[rgb(var(--c-bg-2)/0.8)] px-4 py-1.5 font-hand text-base text-foreground/70 backdrop-blur-sm"
        >
          click an object to open that section
        </motion.div>

        {/* decorative scroll cue */}
        <div
          aria-hidden
          style={{ opacity: paused ? 0 : 1 }}
          className="absolute bottom-7 right-6 z-20 transition-opacity hidden items-center gap-1.5 font-hand text-lg text-[#22372f]/70 dark:text-[#dccdb4]/70 md:flex"
        >
          scroll
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
