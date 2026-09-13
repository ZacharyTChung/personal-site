import { TentSVG } from "@/components/scene/scene-objects";
import { SectionHead } from "@/components/ui/scene-accents";

/**
 * The facts a recruiter scans for, as plain ruled rows. This used to be four
 * bordered cards with an icon each, which looked like a dashboard and said
 * almost nothing.
 */
const facts: [string, string][] = [
  ["Based in", "Los Angeles, open to relocating"],
  ["Studying", "CS and Business Administration at USC, through May 2028"],
  ["Researching", "Storage systems in the Networked Systems Lab"],
  ["Looking for", "Software engineering and technical product roles"],
  ["Training for", "Ironman 70.3 La Quinta, December"],
];

export function About() {
  return (
    <section
      id="about"
      className="relative px-6 py-10 text-foreground md:px-10 md:py-12"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHead
          object={TentSVG}
          title="About me"
          accent="--c-pop-coral"
        />

        <div className="mt-8 space-y-5 text-[1.0625rem] leading-[1.75] text-foreground">
          <p>
            I&apos;m a software engineer based in LA. I study Computer Science
            and Business Administration at USC, and I do storage systems
            research in the Networked Systems Lab.
          </p>
          <p>
            I build web and mobile apps end to end. Lately that has meant an
            iOS app I shipped to the App Store by myself and a benchmarking
            harness for a columnar storage format in the lab.
          </p>
          <p>
            Outside of work I&apos;m training for my first half Ironman and
            planning my next trip.
          </p>
        </div>

        <dl className="mt-10 border-t border-border/70">
          {facts.map(([label, value]) => (
            <div
              key={label}
              className="flex flex-col gap-0.5 border-b border-border/70 py-3 sm:flex-row sm:gap-6 sm:py-2.5"
            >
              <dt className="shrink-0 font-hand text-lg leading-snug text-[rgb(var(--c-warm-1))] sm:w-36 sm:pt-0.5">
                {label}
              </dt>
              <dd className="text-[0.95rem] leading-relaxed text-foreground/95">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
