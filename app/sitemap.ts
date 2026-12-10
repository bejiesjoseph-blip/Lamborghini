import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://lamborghini.bejiesjoseph.workers.dev",
      lastModified: new Date("2026-12-10"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
