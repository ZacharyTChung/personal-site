import Image from "next/image";
import { SoccerBallSVG } from "@/components/scene/scene-objects";
import { SectionHead } from "@/components/ui/scene-accents";

const interests = [
  {
    title: "soccer",
    blurb:
      "I've played since I was a kid and never really stopped. Pickup games, leagues, and the occasional match on the couch.",
    image: "/images/soccer.JPEG",
  },
  {
    title: "travel",
    blurb: "I'll go pretty much anywhere new, usually for the food and the people.",
    image: "/images/travel.jpg",
  },
  {
    title: "training",
    blurb: "Swim, bike, run. Training for a 70.3 in 2027 or 2028.",
    image: "/images/ironman_train.JPG",
  },
  {
    title: "hiking",
    blurb:
      "Most weekends I end up on a trail somewhere, usually the Sierras or the desert.",
    image: "/images/hiking.JPG",
  },
  {
    title: "running",
    blurb: "Easy miles before the city wakes up. A long run fixes most bad days.",
    image: "/images/running.JPG",
  },
];

export function Interests() {
  return (
    <section
      id="interests"
      className="relative px-6 py-10 text-foreground md:px-10 md:py-12"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHead
          section="interests"
          object={SoccerBallSVG}
          title="Outside of work"
          accent="--c-pop-lime"
        />

        {/* plain photos with the caption underneath, always visible. These
            used to be tilted polaroids with washi tape and a hover note. */}
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-5">
          {interests.map((i, n) => (
            <figure key={i.title} className="min-w-0">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-foreground/5">
                <Image
                  src={i.image}
                  alt={i.title}
                  fill
                  sizes="(min-width: 768px) 240px, 45vw"
                  /* the panel is a fixed, separately scrolling container and
                     Chrome's lazy-load observer doesn't fire in it until you
                     scroll, so the photos showed up as blank frames */
                  loading="eager"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  {String(n + 1).padStart(2, "0")}
                  <span className="mx-1.5 opacity-40">/</span>
                  <span className="text-foreground">{i.title}</span>
                </p>
                <p className="mt-1.5 text-[0.9rem] leading-relaxed text-foreground/85">
                  {i.blurb}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
