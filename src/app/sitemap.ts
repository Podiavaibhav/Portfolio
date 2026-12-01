import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { linkedSkills } from "@/lib/skills";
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
    {
      url: `${SITE_URL}/work`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/skills`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...linkedSkills.map((skill) => ({
      url: `${SITE_URL}/skills/${skill.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
    {
      url: `${SITE_URL}/contact`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/legal`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
    ...site.projects.map((project) => ({
      url: `${SITE_URL}/work/${project.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
