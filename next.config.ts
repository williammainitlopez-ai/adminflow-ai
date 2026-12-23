import type { NextConfig } from "next";

/**
 * STATIC_DEMO=true builds a files-only copy of the demo for GitHub Pages, which
 * can't run a server. Every other build is the normal server app.
 */
const staticDemo = process.env.STATIC_DEMO === "true";

const nextConfig: NextConfig = {
  // Static exports don't support these two yet.
  cacheComponents: !staticDemo,
  partialPrefetching: !staticDemo,
  poweredByHeader: false,
  devIndicators: { position: "bottom-right" },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(staticDemo ? staticDemoConfig() : { headers: securityHeaders }),
};

/** GitHub Pages serves the site from a folder named after the repository. */
function staticDemoConfig(): NextConfig {
  return {
    output: "export",
    trailingSlash: true,
    basePath: process.env.STATIC_DEMO_BASE_PATH || undefined,
  };
}

async function securityHeaders() {
  return [
    {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ],
    },
  ];
}

export default nextConfig;
