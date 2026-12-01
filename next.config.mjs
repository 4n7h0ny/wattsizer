import { readFileSync } from "node:fs";

/**
 * Pages removed in the Nov 2026 consolidation (near-duplicate model × appliance runtime
 * pages and rarely searched comparisons) redirect permanently to the page that replaced them.
 */
const removedPages = JSON.parse(readFileSync(new URL("./redirects.json", import.meta.url), "utf8"));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return removedPages;
  },
};

export default nextConfig;
