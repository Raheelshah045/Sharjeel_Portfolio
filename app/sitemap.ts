import type { MetadataRoute } from "next";

const siteUrl = "https://sharjeeljamal.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/experience", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/expertise", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/education", priority: 0.7, changeFrequency: "yearly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "yearly" as const },
  ];
  return routes.map((route) => ({
    url: siteUrl + route.path,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
