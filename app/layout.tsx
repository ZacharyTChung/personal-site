import type { Metadata, Viewport } from "next";
import { Karla, Fraunces, Kalam, IBM_Plex_Mono } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// body: humanist grotesque, warm but plain enough for long resume copy
const karla = Karla({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// display: old-style serif with soft, slightly wonky terminals — cut, not generated
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

// handwriting: felt-tip, for margin notes and captions only
const kalam = Kalam({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-hand",
  display: "swap",
});

// mono: dates, numbers and labels, the columns of the index
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zachary Chung, Software Engineer",
  description:
    "Software engineer in LA working across engineering and product. Projects, stack, and how to get in touch.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: "Zachary Chung",
    description:
      "Software engineer in LA working across engineering and product.",
    type: "website",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Zachary Chung",
  jobTitle: "Software Engineer",
  url: SITE_URL,
  email: "mailto:zacharytylerchung@gmail.com",
  telephone: "+1-626-491-8380",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Los Angeles",
    addressRegion: "CA",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Southern California",
  },
  sameAs: [
    "https://github.com/ZacharyTChung",
    "https://www.linkedin.com/in/zachary-chung-07012a319",
  ],
};

export const viewport: Viewport = {
  // dark is the default, so that is the colour the browser chrome should take
  themeColor: "#1a1714",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // The inline script below sets class="dark" on <html> before React
    // hydrates, so the server markup and the client DOM never match here. That
    // is the whole point of doing it inline (it stops the light-mode flash), so
    // tell React to stop reporting it as a mismatch.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if('scrollRestoration' in history){history.scrollRestoration='manual';}window.scrollTo(0,0);var t=localStorage.getItem('theme');if(t!=='light'){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body
        className={`${karla.variable} ${fraunces.variable} ${kalam.variable} ${plexMono.variable} font-sans`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:border-2 focus:border-foreground/20 focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:text-foreground focus:shadow-md"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
