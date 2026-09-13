import { SignpostSVG } from "@/components/scene/scene-objects";
import { SectionHead, MarginNote } from "@/components/ui/scene-accents";

const roles = [
  {
    org: "USC Networked Systems Lab",
    title: "Undergraduate Research Assistant",
    sub: "Viterbi School of Engineering · Los Angeles, CA",
    date: "Dec 2025 to Present",
    points: [
      "Accelerated selective queries 1.30x to 8.14x over tuned Parquet across seven workloads with byte identical Apache Arrow output, by building the benchmarking harness for Mica, a page addressable columnar storage format.",
      "Cut a point query 257x, from 632 ms to 2.46 ms, by implementing page level pruning that touched 6 of 59,543 pages and read 0.18 MiB instead of the full column.",
      "Outperformed indexed Lance and isolated the residual Parquet gap to metadata overhead, ruling out compression and layout as the cause.",
    ],
  },
  {
    org: "AfterQuery (YC S23)",
    title: "SWE Benchmark Task Author, Contract",
    sub: "San Francisco, CA",
    date: "May 2026 to Aug 2026",
    points: [
      "Authored expert level software engineering problems with reference solutions and verifying test suites, tuning difficulty against measured agent solve rates near 70%.",
      "Reviewed peer authored tasks, gating submissions on correctness, reproducibility, and difficulty calibration before release.",
      "Delivered against a multi stage human and model review pipeline at an 87% acceptance rate.",
    ],
  },
];

const leadership = [
  {
    org: "ACM at USC",
    title: "Operations Chair",
    sub: "USC chapter of ACM, the global computing society · 200+ members · Los Angeles, CA",
    date: "Nov 2025 to Present",
    points: [
      "Run weekly meetings and 30+ attendee technical events with speakers from Cisco and Netflix, and help raise $10,000 annually to fund member travel to ACM research conferences.",
    ],
  },
  {
    org: "CodeCanBridge",
    title: "Cofounder and Curriculum Developer",
    sub: "Arcadia, CA",
    date: "April 2022 to May 2024",
    points: [
      "Cofounded a nonprofit teaching coding to 20 students with special needs and drove a district wide special education CS curriculum revision.",
    ],
  },
];

const coursework = [
  "Data Structures and Object Oriented Design",
  "Algorithms",
  "Computer Systems",
  "Databases",
  "Discrete Methods",
];

type Role = (typeof roles)[number];

/**
 * One stop on the trail. Entries hang off a single rule with a marker at each
 * one instead of each sitting in its own bordered card — a resume reads better
 * as a continuous page than as a grid of boxes.
 */
function Stop({ role }: { role: Role }) {
  return (
    <li className="relative pb-8 pl-7 last:pb-0">
      <span
        aria-hidden="true"
        className="absolute left-0 top-[0.45rem] h-[9px] w-[9px] -translate-x-1/2 rounded-full border-2 border-[rgb(var(--c-warm-1))] bg-background"
      />
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="font-display text-[1.2rem] font-semibold leading-snug text-foreground">
          {role.org}
        </h3>
        <span className="whitespace-nowrap font-hand text-[1.05rem] leading-none text-[rgb(var(--c-warm-1))]">
          {role.date}
        </span>
      </div>
      <p className="mt-1 text-[0.95rem] font-medium text-foreground">
        {role.title}
      </p>
      <p className="text-sm text-muted-foreground">{role.sub}</p>
      <ul className="mt-3 space-y-2">
        {role.points.map((point) => (
          <li
            key={point}
            className="flex gap-2.5 text-[0.9375rem] leading-[1.65] text-foreground/95"
          >
            <span
              aria-hidden="true"
              className="mt-[0.7em] h-px w-3 shrink-0 bg-foreground/30"
            />
            <span className="min-w-0">{point}</span>
          </li>
        ))}
      </ul>
    </li>
  );
}

function Trail({ label, items }: { label: string; items: Role[] }) {
  return (
    <div className="mt-9 first:mt-8">
      <MarginNote>{label}</MarginNote>
      <ol className="mt-4 border-l border-dashed border-[rgb(var(--c-warm-1)/0.45)]">
        {items.map((role) => (
          <Stop key={role.org} role={role} />
        ))}
      </ol>
    </div>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      className="relative px-6 py-10 text-foreground md:px-10 md:py-12"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHead
          object={SignpostSVG}
          title="Experience"
          accent="--c-pop-gold"
        />

        <Trail label="work and research" items={roles} />
        <Trail label="leadership" items={leadership} />

        <div className="mt-9">
          <MarginNote>education</MarginNote>
          <div className="mt-4 border-l border-dashed border-[rgb(var(--c-warm-1)/0.45)] pl-7">
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-7 top-[0.45rem] h-[9px] w-[9px] -translate-x-1/2 rounded-full border-2 border-[rgb(var(--c-warm-1))] bg-background"
              />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-display text-[1.2rem] font-semibold leading-snug text-foreground">
                  University of Southern California
                </h3>
                <span className="whitespace-nowrap font-hand text-[1.05rem] leading-none text-[rgb(var(--c-warm-1))]">
                  Expected May 2028
                </span>
              </div>
              <p className="mt-1 text-[0.95rem] font-medium text-foreground">
                B.S. Computer Science and Business Administration
              </p>
              <p className="text-sm text-muted-foreground">
                Viterbi and Marshall · Los Angeles, CA
              </p>
              <p className="mt-4 font-hand text-base leading-none text-muted-foreground">
                coursework
              </p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-foreground/95">
                {coursework.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
