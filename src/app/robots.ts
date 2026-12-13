import { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/affiliate";

// Googlebot spent ~78% of its visits (Nov 2026 crawl stats) on Next.js `?_rsc=`
// prefetch payloads, which are not pages. Block those plus calculator share links
// (?a=..., ?c=...) so crawl visits go to real pages.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/*?_rsc=", "/*&_rsc=", "/*?a=", "/*?c=", "/*?d="],
    },
    sitemap: `${SITE_CONFIG.domain}/sitemap.xml`,
  };
}
