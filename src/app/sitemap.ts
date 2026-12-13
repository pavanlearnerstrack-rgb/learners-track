import type { MetadataRoute } from "next";
import { shortPrograms } from "@/lib/programs";
import { advancedDiplomas } from "@/data/diplomas";
import { miuSpecialisations } from "@/data/miu";
import { blogArticles } from "@/data/blog";
import { regionalCities } from "@/data/locations";

const BASE = "https://www.learnerstrack.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/courses",
    "/advanced-diploma",
    "/bvoc",
    "/miu",
    "/plans",
    "/collaborations",
    "/about",
    "/mentors",
    "/jobs",
    "/blog",
    "/locations",
    "/verify",
    "/career-advisor",
    "/book-demo",
    "/contact",
    "/refer",
    "/student",
    "/privacy-policy",
    "/terms-and-conditions",
    "/refund-policy",
  ];

  const entries: MetadataRoute.Sitemap = [
    ...staticPaths.map((p) => ({
      url: `${BASE}${p || "/"}`,
      changeFrequency: "weekly" as const,
      priority: p === "" ? 1.0 : 0.8,
    })),
    ...shortPrograms.map((p) => ({
      url: `${BASE}/courses/${p.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...advancedDiplomas.map((d) => ({
      url: `${BASE}/advanced-diploma/${d.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...miuSpecialisations.map((m) => ({
      url: `${BASE}/miu/${m.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    ...blogArticles.map((b) => ({
      url: `${BASE}/blog/${b.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...regionalCities.map((c) => ({
      url: `${BASE}/locations/${c.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...shortPrograms.map((p) => ({
      url: `${BASE}/locations/hyderabad/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];

  return entries;
}
