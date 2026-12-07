import type { NextConfig } from "next";

// Content-Security-Policy compatible with Sarion's existing third parties:
// PostHog, Plausible, Google Analytics, Ahrefs, Sentry ingest, and Lemon Squeezy
// checkout. 'unsafe-inline' is required for Next.js' inline bootstrap and the
// analytics snippets (no nonce pipeline in place); everything else is locked to
// 'self' plus the explicit allowlist below. Resend is server-side only (no CSP
// impact); the Lemon checkout is a top-level navigation (allowed by default) but
// frame-src/form-action are allowlisted defensively.
// Next.js dev-mode Fast Refresh evaluates code via eval(), which a strict CSP
// blocks — harmless in prod (no eval there) but breaks dev-mode interactivity.
// Only relax script-src for local development; the production header is
// byte-for-byte unchanged.
const isDev = process.env.NODE_ENV !== "production";

const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://plausible.io https://www.googletagmanager.com https://*.posthog.com https://analytics.ahrefs.com https://www.clarity.ms https://scripts.clarity.ms`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://*.posthog.com https://plausible.io https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://www.google.com https://stats.g.doubleclick.net https://www.googletagmanager.com https://*.clarity.ms https://*.ingest.sentry.io https://api.lemonsqueezy.com https://*.ahrefs.com",
  "frame-src 'self' https://*.lemonsqueezy.com",
  "form-action 'self' https://*.lemonsqueezy.com",
].join("; ");

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "Content-Security-Policy", value: csp },
];

const nextConfig: NextConfig = {
  output: "standalone", // optimized for Docker / Coolify deployment
  reactStrictMode: true,
  // Next 15 streams <title>, canonical, description and robots into <body> on
  // dynamically rendered routes (any page that reads searchParams, e.g. the blog
  // archives) unless the user agent matches this pattern. Production HTML for
  // /blog had its <title> ~21 KB after </head>. Match every UA so all crawlers,
  // link unfurlers and SEO tools receive head metadata in the initial HTML.
  htmlLimitedBots: /.*/,
  async redirects() {
    return [
      { source: "/agency-management-software", destination: "/", permanent: true },
      { source: "/all-in-one-agency-software", destination: "/", permanent: true },
      // The calculators category never had resources: the 12 calculators live at /tools.
      { source: "/resources/calculators", destination: "/tools", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

// Only wrap with Sentry when credentials are available (production builds).
// In dev/CI without a SENTRY_AUTH_TOKEN the wrapper is skipped silently.
if (process.env.SENTRY_AUTH_TOKEN) {
  const { withSentryConfig } = require("@sentry/nextjs");
  module.exports = withSentryConfig(nextConfig, {
    org: process.env.SENTRY_ORG,
    project: process.env.SENTRY_PROJECT,
    authToken: process.env.SENTRY_AUTH_TOKEN,
    silent: true,
    widenClientFileUpload: true,
    disableLogger: true,
    automaticVercelMonitors: false,
  });
} else {
  module.exports = nextConfig;
}

export default nextConfig;
