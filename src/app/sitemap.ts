import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { calculators } from "@/content/calculators";
import { utilityPages } from "@/content/utilities";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;

  const entry = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly",
  ) => ({ url: `${base}${path}`, priority, changeFrequency });

  return [
    entry("/", 1, "weekly"),
    entry("/partners", 0.9),
    entry("/contact", 0.9),
    entry("/careers", 0.8),
    entry("/query", 0.8),
    entry("/knowledge", 0.8, "weekly"),
    entry("/events", 0.7, "weekly"),
    entry("/whats-new", 0.7, "weekly"),
    entry("/news", 0.5),
    ...services.map((s) => entry(`/services/${s.slug}`, 0.9)),
    ...calculators.map((c) => entry(`/knowledge/calculators/${c.slug}`, 0.6)),
    ...utilityPages.map((p) => entry(`/knowledge/utilities/${p.slug}`, 0.6)),
  ];
}
