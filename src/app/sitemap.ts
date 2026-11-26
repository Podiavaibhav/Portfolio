import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/siteUrl";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_URL) return [];
  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "yearly",
      priority: 1,
    },
  ];
}
