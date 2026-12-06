import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  agentRules: false,
  // One 404 page for the whole site (the site has two root layouts)
  experimental: { globalNotFound: true },
  // The reactions API reads the post list, so ship the posts with it
  outputFileTracingIncludes: {
    "/api/reactions/[slug]": ["./content/blog/**"],
    "/api/views/[slug]": ["./content/blog/**"],
  },
  // /blog/<slug>.md serves the raw Markdown of a post (for LLMs)
  async rewrites() {
    return {
      beforeFiles: [{ source: "/blog/:slug.md", destination: "/md/:slug" }],
      afterFiles: [],
      fallback: [],
    }
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
}

export default nextConfig
