import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { WandrPhoneSVG } from "@/components/scene/scene-objects";
import { SectionHead } from "@/components/ui/scene-accents";
import { WANDR_APP_STORE_URL } from "@/lib/wandr";

const features = [
  {
    title: "Build the map",
    text: "Drop a pin anywhere in the world. Add photos, a date, and a note, or let wandr read your camera roll and suggest the trips you never logged.",
  },
  {
    title: "Rank what you've seen",
    text: "Two places, one question: which was better? A handful of taps and your list orders itself. Scores shift as you add more, the way a real opinion does.",
  },
  {
    title: "A wishlist that finds you",
    text: "Save the places you want to go. Turn on wishlist alerts and wandr tells you when you're near one.",
  },
  {
    title: "Share the map, not a screenshot",
    text: "Year cards, passport cards, trip cards, and journey routes, all built from your real pins.",
  },
  {
    title: "Travel with friends",
    text: "Follow the people you travel with, see where they've been, and compare your maps head to head.",
  },
];

const stack = ["React Native", "Expo", "TypeScript", "Firebase", "Mapbox GL"];

function AppleGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.365 1.43c0 1.14-.42 2.2-1.24 3.08-.98 1.06-2.16 1.68-3.3 1.58-.04-1.13.43-2.25 1.2-3.06.86-.94 2.24-1.6 3.34-1.6zM20.7 17.36c-.55 1.27-.82 1.84-1.53 2.96-.99 1.57-2.39 3.53-4.13 3.55-1.54.01-1.94-1.01-4.03-1-2.09.01-2.53 1.02-4.07 1-1.74-.02-3.06-1.79-4.05-3.36C.11 16.1-.18 11.5 1.53 8.99c1.22-1.78 3.14-2.82 4.94-2.82 1.84 0 2.99 1.01 4.51 1.01 1.47 0 2.37-1.01 4.5-1.01 1.6 0 3.3.87 4.51 2.38-3.96 2.17-3.32 7.83.71 8.81z" />
    </svg>
  );
}

export function WandrSection() {
  return (
    <section
      id="wandr"
      className="relative px-6 py-10 text-foreground md:px-10 md:py-12"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHead
          object={WandrPhoneSVG}
          section="wandr"
          title="wandr"
          note="my iOS app"
          accent="--c-pop-teal"
        />

        {/* the app, its icon, and where to get it */}
        <div className="mt-8 flex flex-col gap-5 border-y border-foreground/15 py-6 sm:flex-row sm:items-center sm:gap-7">
          <Image
            src="/images/wandr-icon.png"
            alt="wandr app icon"
            width={112}
            height={112}
            className="h-24 w-24 shrink-0 rounded-[22%] border border-border sm:h-28 sm:w-28"
          />
          <div className="min-w-0 flex-1">
            <p className="font-display text-2xl font-semibold leading-tight">
              wandr
            </p>
            <p className="text-muted-foreground">
              Travel Journal &amp; Map. Map the trips you&apos;ve taken.
            </p>
            <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              Free on the App Store, iOS
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={WANDR_APP_STORE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-md bg-foreground px-4 py-2.5 text-background transition-transform hover:-translate-y-0.5"
              >
                <AppleGlyph className="h-6 w-6" />
                <span className="text-left leading-none">
                  <span className="block text-[10px] font-medium opacity-80">
                    Download on the
                  </span>
                  <span className="mt-0.5 block text-base font-semibold">
                    App Store
                  </span>
                </span>
                <ArrowUpRight className="ml-0.5 h-4 w-4 opacity-70" />
              </a>
            </div>
          </div>
        </div>

        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          wandr is a journal for the places you&apos;ve actually been. Pin a
          place, rate it against the other places you&apos;ve visited, and
          get a score that means something. It comes from your own
          comparisons, not five stars from a stranger.
        </p>

        <dl className="mt-9">
          {features.map((f) => (
            <div
              key={f.title}
              className="grid gap-x-6 gap-y-1 border-b border-foreground/15 py-4 first:border-t sm:grid-cols-[13rem_1fr]"
            >
              <dt className="font-display text-[1.05rem] font-semibold leading-snug text-foreground">
                {f.title}
              </dt>
              <dd className="text-[0.9375rem] leading-[1.7] text-foreground/90">
                {f.text}
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 max-w-2xl text-[0.95rem] leading-relaxed text-muted-foreground">
          Free to use, with an optional wandr+ membership. No ads. Your map is
          yours: make your account private, or hide your places or photos,
          whenever you like.
        </p>

        <div className="mt-8 border-t border-foreground/15 pt-6">
          <p className="text-sm text-muted-foreground">
            I designed and built wandr solo: the Firestore schema, auth, the
            Mapbox GL globe, and the release pipeline.
          </p>
          <p className="mt-2 font-mono text-[11px] text-muted-foreground">
            {stack.join("  /  ")}
          </p>
        </div>
      </div>
    </section>
  );
}
