import type { MetadataRoute } from "next";
import { PROTOTYPE_PATHS, SITE_URL } from "@/components/siteMeta";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: PROTOTYPE_PATHS },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
