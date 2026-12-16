import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // lib/knowledge.ts reads content/knowledge/*.md at request time via readdir, which file
  // tracing can't see; ship the folder with the /api/ask function on Vercel.
  outputFileTracingIncludes: {
    "/api/ask": ["./content/knowledge/**/*"],
  },
  // Keep old Squarespace URLs working (browsers carry #projectN fragments across redirects).
  async redirects() {
    return [
      { source: "/work/bell-churn-black-friday", destination: "/#work", permanent: false },
      { source: "/professional-projects", destination: "/projects-portfolio", permanent: true },
      { source: "/medical-research-project-details", destination: "/work/biofeedback-nutrition-rct", permanent: true },
      { source: "/climbingadventures", destination: "/#play", permanent: true },
      { source: "/climbinginindia", destination: "/#play", permanent: true },
      { source: "/fitness-coaching", destination: "/#play", permanent: true },
      { source: "/cart", destination: "/", permanent: true },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
