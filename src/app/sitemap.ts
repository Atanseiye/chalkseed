import type { MetadataRoute } from "next";
import { navigation } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://chalkseedinitiative.org";

  return navigation.map((item) => ({
    url: `${base}${item.href}`,
    lastModified: new Date(),
    changeFrequency: item.href === "/" ? "weekly" : "monthly",
    priority: item.href === "/" ? 1 : 0.8
  }));
}
