/**
 * Curated auto-fetch for the Projects section.
 *
 * We keep a hand-picked allowlist of repos (so homework/forks never show up)
 * and merge in *live* data from the GitHub API — description, primary
 * language, stars, and last-pushed date — so the section stays current on each
 * deploy without hand-editing. Everything fetched is wrapped in try/catch with
 * a static fallback, so the page renders even with no network / rate limits.
 */

import { WANDR_APP_STORE_URL } from "./wandr";

const USER = "ZacharyTChung";

export interface Project {
  slug: string;
  title: string;
  /** one line for the index row, e.g. "iOS app on the App Store" */
  kind: string;
  /** when it started, e.g. "Jun 2026" */
  when: string;
  /** big faint monogram shown on the card cover */
  mark: string;
  description: string;
  tags: string[];
  /** CSS background for the generated cover */
  gradient: string;
  /** live / homepage URL, or null */
  href: string | null;
  /** label for the live link, e.g. "App Store" (defaults to "Live") */
  hrefLabel?: string;
  /** GitHub URL, or null when the repo is private */
  repo: string | null;
  role?: string;
  award?: string;
  /** resume-style bullet points shown under the description */
  highlights?: string[];
  /** e.g. "Updated Jun 2026" */
  date: string;
  stars: number;
  language: string | null;
}

interface Override {
  repo: string;
  title: string;
  kind: string;
  /** started, from the repo's creation date */
  when: string;
  mark: string;
  tags: string[];
  gradient: string;
  role?: string;
  award?: string;
  highlights?: string[];
  /** fallback used only when GitHub has no description / fetch fails */
  blurb?: string;
  /** overrides GitHub homepage */
  live?: string;
  /** label for the live link, e.g. "App Store" */
  liveLabel?: string;
  /** the repo is private: skip the GitHub fetch and show no code link */
  private?: boolean;
}

/** Display order = curated order (most compelling / recent first). */
const CURATED: Override[] = [
  {
    repo: "wandr",
    kind: "iOS app on the App Store",
    when: "Jun 2026",
    title: "Wandr",
    mark: "WN",
    tags: ["iOS", "React Native", "Expo", "TypeScript", "Firebase", "Mapbox GL"],
    gradient: "linear-gradient(135deg,#102a28 0%,#1f5b54 60%,#3f9182 100%)",
    role: "Built it",
    live: WANDR_APP_STORE_URL,
    liveLabel: "App Store",
    private: true,
    blurb:
      "iOS travel journal and place ranking app. Pin the places you've been and want to go, rank them, and share itineraries.",
    highlights: [
      "Sole engineer and designer: Firestore schema, auth, Mapbox GL globe rendering, and the EAS release pipeline.",
      "Place ranking as binary insertion: about 280 comparisons to order 50 places instead of 1,225 pairwise.",
      "Feed loads resolve in one batched query with cursor pagination, cached locally for offline reads and optimistic writes.",
    ],
  },
  {
    repo: "decID",
    kind: "Age verification prototype",
    when: "Oct 2026",
    title: "decID",
    mark: "dID",
    tags: ["TypeScript", "Next.js", "Solidity", "SD-JWT", "Playwright"],
    gradient: "linear-gradient(135deg,#141a2a 0%,#2f3f6e 60%,#6a7fc4 100%)",
    role: "Built it",
    blurb:
      "Prove you're 21 and nothing else. Reusable age verification: verify once into a phone wallet, then answer 21+ with one tap online or at a venue door.",
    highlights: [
      "Businesses get a yes or no plus a signed, hash-chained compliance receipt, and never hold a name, birth date, or ID photo.",
      "A Pass can come from the driver's licence in a phone wallet over the Digital Credentials API (ISO 18013-7), asking only for over 18 and over 21.",
      "W3C Verifiable Credentials as SD-JWT, an on-chain revocation registry in Solidity, and end-to-end Playwright tests with accessibility audits.",
    ],
  },
  {
    repo: "pl-player-profiling",
    kind: "Research paper with Christian Chung",
    when: "Sep 2026",
    title: "Two Modes, Not Many Types",
    mark: "2M",
    tags: ["Python", "scikit-learn", "Clustering", "Statistics", "LaTeX"],
    gradient: "linear-gradient(135deg,#132418 0%,#2f6a3e 60%,#6aaa6a 100%)",
    role: "Co-author",
    highlights: [
      "Tests whether football player roles exist as clusters at all, on 13,822 player-seasons across the big five European leagues.",
      "Calibrates cluster quality against three clusterless nulls. Two modes are real (z = 8.0 to 13.9 against the hardest null) and finer taxonomies are not.",
      "Rebuilt the sample after FBref withdrew its Opta stats in Jan 2026, with SHA-256 checked archives and tests that fail on empty features.",
    ],
  },
  {
    repo: "Agentic-Phone-Automation",
    kind: "Hackathon winner, team of 3",
    when: "Apr 2026",
    title: "Agentic iOS Accessibility",
    mark: "iA",
    tags: ["Swift", "SwiftUI", "Claude API", "AVFoundation", "XCTest"],
    gradient: "linear-gradient(135deg,#20162e 0%,#4a3a6e 60%,#8a7ab8 100%)",
    role: "Hackathon",
    award: "Winning Team · Claude Builder Hackathon (UCLA · USC · Caltech)",
    blurb:
      "Voice-driven iPhone agent that reads on-screen context, runs multi-step cross-app workflows, and narrates each action in real time for blind and low-vision users.",
    highlights: [
      "Top 3 of 50+ teams as a team of 3 in a 6 hour build, operating a real iPhone by voice.",
      "Claude reads the live screen, picks the next UI action, and narrates it aloud, with a human in the loop safety gate.",
      "Cut per step API cost 90% and task time 3.4x with prompt caching, rolling summaries, and compressed screenshots.",
    ],
  },
  {
    repo: "why-we-watch",
    kind: "NFL attention study, in progress",
    when: "Dec 2026",
    title: "Why We Watch",
    mark: "WW",
    tags: ["Python", "nflverse", "Wikipedia API", "YouTube API", "Modeling"],
    gradient: "linear-gradient(135deg,#2a1a12 0%,#6e3a24 60%,#b8703f 100%)",
    role: "In progress",
    highlights: [
      "How much do team brand, late-game drama, playoff stakes, and time slot each drive attention to an NFL game, 2021 through 2026?",
      "Measures attention with Wikipedia pageviews and official YouTube highlight stats, joined to nflverse win probabilities.",
    ],
  },
  {
    repo: "alpha-edge",
    kind: "Prediction market signals",
    when: "May 2026",
    title: "Alpha Edge",
    mark: "AE",
    tags: ["Python", "Claude API", "Polymarket", "Kalshi", "Bayesian fusion"],
    gradient: "linear-gradient(135deg,#2a1d12 0%,#7a4a24 60%,#c4943f 100%)",
    role: "Built it",
    blurb:
      "Prediction-market intelligence engine that fuses Polymarket and Kalshi prices with multi-source sentiment classified by Claude, then Bayesian-fuses them into edge-tier signals.",
  },
  {
    repo: "shadowbox",
    kind: "Webcam boxing game in the browser",
    when: "May 2026",
    title: "Shadowbox",
    mark: "SB",
    tags: ["TypeScript", "Three.js", "MediaPipe Pose", "WebGL", "Computer vision"],
    gradient: "linear-gradient(135deg,#2a1414 0%,#6e2f2f 60%,#c4553f 100%)",
    role: "Built it",
    blurb:
      "Browser-native boxing game controlled entirely by your webcam — punch, dodge, and block with your body. Powered by MediaPipe Pose and Three.js.",
  },
  {
    repo: "profbench",
    kind: "LLM benchmark for procurement",
    when: "Apr 2026",
    title: "ProfBench",
    mark: "PB",
    tags: ["Python", "Claude API", "LLM eval", "Hugging Face", "Streamlit"],
    gradient: "linear-gradient(135deg,#13241d 0%,#2e6048 60%,#5a9a6a 100%)",
    role: "Author",
    blurb:
      "Domain-specific LLM benchmark for procurement / source-to-pay reasoning (AfterQuery-style), with Claude as autograder, loss analysis, and a Hugging Face dataset export.",
  },
  {
    repo: "AdaptiveIO_Journal",
    kind: "Systems study, mmap vs io_uring",
    when: "Apr 2026",
    title: "Adaptive I/O Study",
    mark: "IO",
    tags: ["C++", "Apache Arrow", "io_uring", "mmap", "Linux"],
    gradient: "linear-gradient(135deg,#161f2c 0%,#33506e 60%,#6a96b8 100%)",
    role: "Author",
    blurb:
      "17 controlled experiments across 8 phases comparing mmap vs io_uring for analytical I/O. Identified NVMe queue saturation as the scaling limit and shipped 5 engineering recommendations.",
  },
];

interface GhRepo {
  description: string | null;
  homepage: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  pushed_at: string;
}

function fmtDate(iso: string): string {
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    year: "numeric",
  });
}

async function fetchRepo(name: string): Promise<GhRepo | null> {
  try {
    const res = await fetch(`https://api.github.com/repos/${USER}/${name}`, {
      headers: {
        Accept: "application/vnd.github+json",
        ...(process.env.GITHUB_TOKEN
          ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
          : {}),
      },
      // ISR: refresh hourly without a rebuild
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return (await res.json()) as GhRepo;
  } catch {
    return null;
  }
}

// Strip em/en dashes, double hyphens, and semicolons from copy.
function clean(s: string): string {
  return s
    .replace(/\s*[—–]\s*/g, ", ")
    .replace(/\s*--\s*/g, ", ")
    .replace(/\s*;\s*/g, ", ")
    .trim();
}

export async function getProjects(): Promise<Project[]> {
  return Promise.all(
    CURATED.map(async (o): Promise<Project> => {
      const gh = o.private ? null : await fetchRepo(o.repo);
      const liveDesc = gh?.description?.trim();
      const homepage = o.live ?? (gh?.homepage?.trim() || null);
      return {
        slug: o.repo,
        title: o.title,
        kind: o.kind,
        when: o.when,
        mark: o.mark,
        description: clean(liveDesc || o.blurb || ""),
        tags: o.tags,
        gradient: o.gradient,
        href: homepage,
        hrefLabel: o.liveLabel,
        repo: o.private
          ? null
          : (gh?.html_url ?? `https://github.com/${USER}/${o.repo}`),
        role: o.role,
        award: o.award,
        highlights: o.highlights,
        date: gh?.pushed_at ? `Updated ${fmtDate(gh.pushed_at)}` : "",
        stars: gh?.stargazers_count ?? 0,
        language: gh?.language ?? null,
      };
    }),
  );
}

export const LANG_COLORS: Record<string, string> = {
  Python: "#3776ab",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  "C++": "#f34b7d",
  Swift: "#f05138",
  Java: "#b07219",
  Go: "#00add8",
  Rust: "#dea584",
};
