import path from "node:path";
import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";
const appOrigin = (process.env.NEXT_PUBLIC_APP_URL ?? "https://app.trysarion.com").replace(/\/$/, "");

const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://plausible.io https://www.googletagmanager.com https://*.posthog.com https://analytics.ahrefs.com https://www.clarity.ms https://scripts.clarity.ms`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://*.posthog.com https://plausible.io https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://www.google.com https://stats.g.doubleclick.net https://www.googletagmanager.com https://*.clarity.ms https://*.ingest.sentry.io https://*.ahrefs.com",
  "frame-src 'self'",
  "form-action 'self'",
].join("; ");

const headers = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "Content-Security-Policy", value: csp },
];

const legacyAppRoutes = [
  "/login", "/signup", "/forgot-password", "/reset-password", "/verify-email",
  "/dashboard/:path*", "/activity/:path*", "/automations/:path*", "/clients/:path*",
  "/finance/:path*", "/invoices/:path*", "/projects/:path*", "/proposals/:path*",
  "/recurring/:path*", "/reports/:path*", "/settings/:path*", "/team/:path*",
  "/time/:path*", "/checkout/:path*", "/portal/:path*", "/p/:path*",
];

const config: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: path.join(__dirname, "../.."),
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
      ...legacyAppRoutes.map((source) => ({
        source,
        destination: `${appOrigin}${source}`,
        permanent: false,
      })),
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers }];
  },
};

export default config;

