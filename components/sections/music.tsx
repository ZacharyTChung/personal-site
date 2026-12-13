import { CampfireSVG } from "@/components/scene/scene-objects";
import { SectionHead } from "@/components/ui/scene-accents";
import { CampfirePomodoro } from "./campfire-pomodoro";

export function Music() {
  return (
    <section
      id="music"
      className="relative px-6 py-10 text-foreground md:px-10 md:py-12"
    >
      <div className="mx-auto max-w-2xl">
        <SectionHead
          object={CampfireSVG}
          section="music"
          title="Campfire pomodoro"
          accent="--c-pop-pink"
        >
          <p>
            A pomodoro timer I built into the site. Start a session and the
            fire burns until time is up.
          </p>
        </SectionHead>

        <div className="mt-8 overflow-hidden rounded-md border border-border">
          <CampfirePomodoro />
        </div>
      </div>
    </section>
  );
}
