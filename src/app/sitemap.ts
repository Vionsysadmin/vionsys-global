import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://vionsysglobal.com";

  const staticRoutes = [
    "",
    "/services",
    "/services/digital-transformation",
    "/services/custom-software",
    "/services/cloud",
    "/services/ai-ml",
    "/services/mobile",
    "/services/web",
    "/about",
    "/portfolio",
    "/insights",
    "/contact",
    "/careers",
    "/privacy",
    "/terms",
    "/cookies",
    "/accessibility",
  ];

  const lastModified = new Date();

  return staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/services") ? 0.8 : 0.6,
  }));
}