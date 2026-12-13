import { SignpostSVG } from "@/components/scene/scene-objects";
import { SectionHead, Label } from "@/components/ui/scene-accents";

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
 * One entry, as a row of the index: dates in the left column, the role on the
 * right. Same grammar as Projects and Awards, so the whole site reads as one
 * document rather than a different widget per section.
 */
function Row({ role }: { role: Role }) {
  return (
    <li className="grid gap-x-6 gap-y-1 border-b border-foreground/15 py-6 sm:grid-cols-[8.5rem_1fr]">
      <p className="font-mono text-[11.5px] leading-relaxed tabular-nums text-muted-foreground sm:pt-1.5">
        {role.date}
      </p>
      <div className="min-w-0">
        <h3 className="font-display text-[1.25rem] font-semibold leading-snug text-foreground">
          {role.org}
        </h3>
        <p className="mt-0.5 text-[0.95rem] text-foreground">{role.title}</p>
        <p className="text-sm text-muted-foreground">{role.sub}</p>
        <ul className="mt-3.5 space-y-2.5">
          {role.points.map((point) => (
            <li
              key={point}
              className="grid grid-cols-[0.9rem_1fr] text-[0.9375rem] leading-[1.65] text-foreground/90"
            >
              <span aria-hidden="true" className="text-muted-foreground">
                -
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function Group({ label, items }: { label: string; items: Role[] }) {
  return (
    <div className="mt-10 first:mt-8">
      <Label>{label}</Label>
      <ol className="mt-3 border-t border-foreground/15">
        {items.map((role) => (
          <Row key={role.org} role={role} />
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
          section="experience"
          object={SignpostSVG}
          title="Experience"
          accent="--c-pop-gold"
        />

        <Group label="Work and research" items={roles} />
        <Group label="Leadership" items={leadership} />

        <div className="mt-10">
          <Label>Education</Label>
          <div className="mt-3 grid gap-x-6 gap-y-1 border-y border-foreground/15 py-6 sm:grid-cols-[8.5rem_1fr]">
            <p className="font-mono text-[11.5px] leading-relaxed text-muted-foreground sm:pt-1.5">
              Expected May 2028
            </p>
            <div className="min-w-0">
              <h3 className="font-display text-[1.25rem] font-semibold leading-snug text-foreground">
                University of Southern California
              </h3>
              <p className="mt-0.5 text-[0.95rem] text-foreground">
                B.S. Computer Science and Business Administration
              </p>
              <p className="text-sm text-muted-foreground">
                Viterbi and Marshall · Los Angeles, CA
              </p>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                Coursework
              </p>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-foreground/90">
                {coursework.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
