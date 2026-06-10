import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pages = [
    { path: "", priority: 1, changeFrequency: "monthly" as const },
    { path: "/over", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/zonnen", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/studio", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.9, changeFrequency: "monthly" as const },
    {
      path: "/privacyverklaring",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
  ];

  return pages.map(({ path, priority, changeFrequency }) => ({
    url: `${siteConfig.url}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
