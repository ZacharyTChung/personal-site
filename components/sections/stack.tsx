import { BackpackSVG } from "@/components/scene/scene-objects";
import { SectionHead } from "@/components/ui/scene-accents";

const groups = [
  {
    label: "languages",
    items: ["Python", "TypeScript", "JavaScript", "Swift", "C++", "Rust", "SQL"],
  },
  {
    label: "frameworks",
    items: [
      "React Native",
      "Expo",
      "Node.js",
      "Express",
      "SwiftUI",
      "React",
      "Mapbox GL",
    ],
  },
  {
    label: "infrastructure",
    items: [
      "PostgreSQL",
      "Firebase",
      "AWS",
      "Docker",
      "Git",
      "REST APIs",
      "CI/CD",
      "Linux",
    ],
  },
  {
    label: "testing and AI",
    items: [
      "pytest",
      "XCTest",
      "Unit and integration testing",
      "LLM APIs",
      "Agentic tool calling",
      "Evaluation harnesses",
    ],
  },
];

/**
 * What's in the pack. Written out as a list, the way you'd actually write a
 * packing list — not four bordered cards of pill-shaped tags.
 */
export function Stack() {
  return (
    <section
      id="stack"
      className="relative px-6 py-10 text-foreground md:px-10 md:py-12"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHead
          object={BackpackSVG}
          title="Stack"
          accent="--c-pop-teal"
        >
          <p>What I build with, roughly in order of how often I reach for it.</p>
        </SectionHead>

        <dl className="mt-8">
          {groups.map((g) => (
            <div
              key={g.label}
              className="border-b border-border/70 py-4 first:border-t sm:flex sm:gap-8"
            >
              <dt className="shrink-0 font-hand text-lg leading-none text-[rgb(var(--c-pop-teal))] sm:w-40 sm:pt-1">
                {g.label}
              </dt>
              <dd className="mt-1.5 text-[1.0625rem] leading-[1.7] text-foreground sm:mt-0">
                {g.items.map((item, i) => (
                  <span key={item}>
                    {i > 0 && (
                      <span aria-hidden="true" className="text-foreground/25">
                        {" · "}
                      </span>
                    )}
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
