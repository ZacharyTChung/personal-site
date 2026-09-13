import { RaceCountdown } from "@/components/ui/race-countdown";
import { BikeSVG } from "@/components/scene/scene-objects";
import { SectionHead } from "@/components/ui/scene-accents";

export function IronmanSection() {
  return (
    <section
      id="ironman"
      className="relative px-6 py-10 text-foreground md:px-10 md:py-12"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHead
          object={BikeSVG}
          title="Ironman 70.3"
          note="december, la quinta"
          accent="--c-pop-sky"
        >
          <p>
            I&apos;m training for my first half Ironman: a 1.2 mile swim, a 56
            mile bike, and a 13.1 mile run.
          </p>
        </SectionHead>

        <div className="mt-8">
          <RaceCountdown
            raceDate="2026-12-06T07:00:00-08:00"
            trainingStart="2025-12-06T00:00:00-08:00"
            raceLabel="Ironman 70.3 La Quinta"
          />
        </div>
      </div>
    </section>
  );
}
