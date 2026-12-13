import { FlagSVG } from "@/components/scene/scene-objects";
import { SectionHead } from "@/components/ui/scene-accents";

const awards = [
  {
    title: "Winning Team, Claude Builder Hackathon",
    org: "UCLA · USC · Caltech",
    date: "April 2026",
    note: "Placed top 3 of 50+ teams in a 6 hour build with a voice-driven iPhone agent that runs multi-step tasks across apps and reads each step out loud for blind and low-vision users.",
  },
  {
    title: "Director's Scholar",
    org: "USC",
    date: "Scholarship",
    note: "Merit scholarship awarded for academic achievement.",
  },
  {
    title: "Dean's List · 4×",
    org: "USC",
    date: "Academics",
    note: "Made the Dean's List four semesters.",
  },
];

export function Awards() {
  return (
    <section
      id="awards"
      className="relative px-6 py-10 text-foreground md:px-10 md:py-12"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHead
          object={FlagSVG}
          section="awards"
          title="Awards"
          accent="--c-pop-gold"
        />

        <ol className="mt-8 border-t border-foreground/15">
          {awards.map((a) => (
            <li
              key={a.title}
              className="grid gap-x-6 gap-y-1 border-b border-foreground/15 py-5 sm:grid-cols-[8.5rem_1fr]"
            >
              <p className="font-mono text-[11.5px] leading-relaxed text-muted-foreground sm:pt-1">
                {a.date}
              </p>
              <div className="min-w-0">
                <h3 className="font-display text-[1.2rem] font-semibold leading-snug text-foreground">
                  {a.title}
                </h3>
                <p className="mt-0.5 text-sm text-muted-foreground">{a.org}</p>
                <p className="mt-2.5 max-w-2xl text-[0.9375rem] leading-[1.65] text-foreground/90">
                  {a.note}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
