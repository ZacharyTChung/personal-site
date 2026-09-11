/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: __dirname,
  },

  // Build to a plain folder of HTML/CSS/JS in `out/`, so the site can be served
  // by any static host. Nothing here needs a server at runtime: the GitHub data
  // in lib/github.ts is fetched during the build.
  output: "export",

  images: {
    // Static export has no image optimizer. Sources in public/images are
    // already sized for how they're displayed, so serve them as-is.
    unoptimized: true,
  },
};

module.exports = nextConfig;
