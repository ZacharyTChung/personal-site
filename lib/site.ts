/**
 * Canonical origin for the site, used by metadata, JSON-LD, robots, and the
 * sitemap so they all agree.
 *
 * Set NEXT_PUBLIC_SITE_URL in the host's environment variables to override.
 * Once zacharychung.com is pointed at a deploy, set it there (or change the
 * fallback below) so canonical URLs and OG tags stop naming the old host.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://zacharychung.vercel.app";
