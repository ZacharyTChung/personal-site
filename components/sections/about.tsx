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
  ["Training for", "A half Ironman, racing in 2027 or 2028"],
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
          section="about"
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
            Outside of work I&apos;m training for a half Ironman and
            planning my next trip.
          </p>
        </div>

        <dl className="mt-10 border-t border-foreground/15">
          {facts.map(([label, value]) => (
            <div
              key={label}
              className="grid gap-x-6 gap-y-0.5 border-b border-foreground/15 py-3 sm:grid-cols-[8.5rem_1fr]"
            >
              <dt className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-muted-foreground sm:pt-1">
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
