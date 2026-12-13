import { Mail, Github, Linkedin, MapPin, Phone } from "lucide-react";
import { SectionHead } from "@/components/ui/scene-accents";

type Seat = {
  icon: typeof Github;
  label: string;
  value: string;
  href: string | null;
};

const seats: Seat[] = [
  {
    icon: Github,
    label: "GitHub",
    value: "ZacharyTChung",
    href: "https://github.com/ZacharyTChung",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Zachary Chung",
    href: "https://www.linkedin.com/in/zachary-chung-07012a319",
  },
  {
    icon: Mail,
    label: "Email",
    value: "zacharytylerchung@gmail.com",
    href: "mailto:zacharytylerchung@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "626.491.8380",
    href: "tel:+16264918380",
  },
  {
    icon: MapPin,
    label: "Based in",
    value: "Los Angeles, CA",
    href: null,
  },
];

function Campfire() {
  return (
    <svg
      viewBox="0 0 220 170"
      className="h-auto w-[200px]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cf-flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="rgb(var(--c-warm-3))" />
          <stop offset="0.5" stopColor="rgb(var(--c-warm-1))" />
          <stop offset="1" stopColor="#ffe6a8" />
        </linearGradient>
        <radialGradient id="cf-glow" cx="50%" cy="62%" r="55%">
          <stop offset="0" stopColor="rgb(var(--c-warm-1) / 0.45)" />
          <stop offset="1" stopColor="transparent" />
        </radialGradient>
      </defs>

      {/* ground glow */}
      <ellipse cx="110" cy="138" rx="98" ry="28" fill="url(#cf-glow)" />

      {/* stone ring */}
      {[
        [58, 142],
        [80, 152],
        [110, 156],
        [140, 152],
        [162, 142],
      ].map(([cx, cy]) => (
        <ellipse key={cx} cx={cx} cy={cy} rx="11" ry="7" fill="#46423b" />
      ))}
      {[
        [70, 149],
        [150, 149],
        [110, 152],
      ].map(([cx, cy]) => (
        <ellipse key={`d${cx}`} cx={cx} cy={cy} rx="7" ry="4.5" fill="#332f2a" />
      ))}

      {/* logs */}
      <rect x="74" y="130" width="72" height="12" rx="6" fill="#6b4226" transform="rotate(11 110 136)" />
      <rect x="74" y="130" width="72" height="12" rx="6" fill="#7d4f2d" transform="rotate(-11 110 136)" />

      {/* flames */}
      <path
        className="flame"
        d="M110 138 C86 116 92 96 104 80 C100 98 108 106 114 110 C110 92 116 78 110 62 C130 86 134 112 124 132 C130 124 132 112 130 102 C140 120 136 134 110 138 Z"
        fill="url(#cf-flame)"
      />
      <path
        className="flame flame-mid"
        d="M110 138 C99 122 101 108 109 96 C107 110 113 116 117 120 C115 102 119 92 115 84 C129 100 129 122 119 134 Z"
        fill="rgb(var(--c-warm-1))"
      />
      <path
        className="flame flame-core"
        d="M110 136 C104 124 106 112 111 102 C116 112 118 124 110 136 Z"
        fill="#ffeec2"
      />

      {/* embers */}
      <circle className="ember" cx="96" cy="118" r="2" fill="rgb(var(--c-warm-1))" style={{ animationDelay: "0s" }} />
      <circle className="ember" cx="124" cy="112" r="1.6" fill="rgb(var(--c-warm-2))" style={{ animationDelay: "1.1s" }} />
      <circle className="ember" cx="110" cy="122" r="1.5" fill="#ffe6a8" style={{ animationDelay: "2.2s" }} />
    </svg>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      className="relative px-6 pb-10 pt-10 text-foreground md:px-10 md:pt-12"
    >
      <div className="relative mx-auto max-w-3xl">
        <SectionHead section="contact" title="Get in touch" accent="--c-warm-1">
          <p className="text-[1.0625rem] text-foreground/90">
            I&apos;m looking for software engineering and technical product
            roles. Email is the fastest way to reach me.
          </p>
        </SectionHead>

        <div className="mt-8 grid items-center gap-8 md:grid-cols-[1fr_220px]">
          <ul className="border-t border-foreground/15">
            {seats.map((s) => {
              const Icon = s.icon;
              const value = (
                <span className="inline-flex min-w-0 items-center gap-2.5 break-all">
                  <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
                  {s.value}
                </span>
              );
              return (
                <li
                  key={s.label}
                  className="grid gap-x-6 gap-y-1 border-b border-foreground/15 py-3.5 sm:grid-cols-[6.5rem_1fr]"
                >
                  <span className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-muted-foreground sm:pt-0.5">
                    {s.label}
                  </span>
                  {s.href ? (
                    <a
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                      className="text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="text-foreground">{value}</span>
                  )}
                </li>
              );
            })}
          </ul>

          {/* the fire from the clearing, still burning */}
          <div className="hidden justify-center md:flex">
            <Campfire />
          </div>
        </div>
      </div>

      <footer className="relative mx-auto mt-12 max-w-3xl border-t border-foreground/15 pt-6 font-mono text-[11px] text-muted-foreground">
        <p>
          Built in Los Angeles with Next.js and Tailwind. ©{" "}
          {new Date().getFullYear()} Zachary Chung.
        </p>
      </footer>
    </section>
  );
}
