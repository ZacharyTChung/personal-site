import { BikeSVG } from "@/components/scene/scene-objects";
import { SectionHead } from "@/components/ui/scene-accents";

const legs: [string, string, string][] = [
  ["swim", "1.2", "miles"],
  ["bike", "56", "miles"],
  ["run", "13.1", "miles"],
];

export function IronmanSection() {
  return (
    <section
      id="ironman"
      className="relative px-6 py-10 text-foreground md:px-10 md:py-12"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHead
          object={BikeSVG}
          section="ironman"
          title="Ironman 70.3"
          accent="--c-pop-sky"
        >
          <p>
            I&apos;m training for a half Ironman. I&apos;m aiming to race in
            2027 or 2028 and haven&apos;t picked the race yet.
          </p>
        </SectionHead>

        <div className="mt-8 grid grid-cols-3 border-y border-foreground/15">
          {legs.map(([leg, dist, unit], i) => (
            <div
              key={leg}
              className={`px-2 py-5 text-center ${i > 0 ? "border-l border-foreground/15" : ""}`}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {leg}
              </p>
              <p className="mt-2 font-display text-3xl font-bold tabular-nums text-foreground md:text-4xl">
                {dist}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{unit}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-right font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
          70.3 miles total
        </p>
      </div>
    </section>
  );
}
