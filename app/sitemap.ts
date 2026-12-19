import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { publishedCaseStudies } from "@/data/caseStudies";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url, changeFrequency: "monthly", priority: 1 },
    ...publishedCaseStudies().map((c) => ({ url: `${SITE.url}/case-studies/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
