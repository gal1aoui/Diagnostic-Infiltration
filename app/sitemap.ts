import type { MetadataRoute } from "next";
import {
  REQUIRED_AREAS,
  REQUIRED_SEO_PAGES,
  REQUIRED_SERVICES,
} from "@/lib/brief-content";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://diagnostic-infiltration.ch";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/services", "/zones", "/blog", "/contact"];
  const serviceRoutes = REQUIRED_SERVICES.map(
    (service) => `/services/${service.slug}`,
  );
  const areaRoutes = REQUIRED_AREAS.map((area) => `/zones/${area.slug}`);
  const seoRoutes = REQUIRED_SEO_PAGES.map((slug) => `/${slug}`);

  return [...staticRoutes, ...serviceRoutes, ...areaRoutes, ...seoRoutes].map(
    (route) => ({
      url: `${BASE_URL}${route}`,
      changeFrequency: "monthly",
      priority: route === "" ? 1 : route.startsWith("/expert") ? 0.8 : 0.7,
    }),
  );
}
