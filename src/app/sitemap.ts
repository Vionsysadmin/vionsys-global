import type { MetadataRoute } from "next";
import { fetchBlogs, getSiteBaseUrl } from "@/lib/blogApi";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteBaseUrl();

  const staticRoutes = [
    "",
    "/services",
    "/services/web-design",
    "/services/digital-marketing",
    "/services/website-development",
    "/services/branding",
    "/services/seo",
    "/about",
    "/portfolio",
    "/blog",
    "/insights",
    "/contact",
  ];

  const lastModified = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" || route === "/blog" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/services") || route === "/blog" ? 0.8 : 0.6,
  }));

  try {
    const { blogs } = await fetchBlogs({ page: 1, limit: 50 });
    const blogEntries: MetadataRoute.Sitemap = blogs.map((blog) => ({
      url: `${baseUrl}/blog/${blog.slug}`,
      lastModified: blog.updatedAt ? new Date(blog.updatedAt) : lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    }));
    return [...staticEntries, ...blogEntries];
  } catch {
    return staticEntries;
  }
}
