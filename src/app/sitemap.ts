import type { MetadataRoute } from "next";
import { brandConfig, blogs } from "@/data/resolve";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = ["", "/about", "/team", "/services", "/industries", "/case-highlights", "/blogs", "/events", "/contact"];
  return [
    ...routes.map((r) => ({ url: `${brandConfig.url}${r}`, lastModified: now, priority: r === "" ? 1 : 0.8 })),
    ...blogs.map((b) => ({ url: `${brandConfig.url}/blogs/${b.slug}`, lastModified: new Date(b.publishedAt), priority: 0.75 })),
  ];
}
