#!/usr/bin/env node
// Pre-deploy gate: boots the already-built marketing app (`npm run build:marketing`)
// with `next start`, crawls it with scripts/seo-audit.mjs, and exits with the
// audit's status. Run locally before every deploy and in CI after the build.
//
//   npm run build:marketing && npm run seo:audit:local
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = process.env.SEO_AUDIT_PORT ?? "3123";
const base = `http://localhost:${port}`;
const env = {
  ...process.env,
  NODE_ENV: "production",
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL ?? "https://trysarion.com",
  NEXT_PUBLIC_MARKETING_URL: process.env.NEXT_PUBLIC_MARKETING_URL ?? "https://trysarion.com",
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL ?? "https://app.trysarion.com",
};

const nextBin = path.join(root, "node_modules", "next", "dist", "bin", "next");
const server = spawn(process.execPath, [nextBin, "start", "-p", port], {
  cwd: path.join(root, "apps", "marketing"),
  env,
  stdio: ["ignore", "inherit", "inherit"],
});

const stop = () => {
  if (!server.killed) server.kill();
};
process.on("exit", stop);
process.on("SIGINT", () => process.exit(130));

async function waitForServer(timeoutMs = 60_000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const res = await fetch(`${base}/robots.txt`);
      if (res.ok) return;
    } catch {
      // not listening yet
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`marketing server did not start on ${base} within ${timeoutMs / 1000}s — did you run npm run build:marketing?`);
}

try {
  await waitForServer();
  const audit = spawn(
    process.execPath,
    [path.join(root, "scripts", "seo-audit.mjs"), base, "--canonical-origin=https://trysarion.com", "--strict", ...process.argv.slice(2)],
    { cwd: root, stdio: "inherit" },
  );
  const code = await new Promise((resolve) => audit.on("exit", resolve));
  stop();
  process.exit(code ?? 1);
} catch (error) {
  console.error(error.message);
  stop();
  process.exit(1);
}
