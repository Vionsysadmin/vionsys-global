import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://vionsysglobal.com";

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
    "/insights",
    "/contact",
  ];

  const lastModified = new Date();

  return staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/services") ? 0.8 : 0.6,
  }));
}