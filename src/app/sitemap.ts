import type { MetadataRoute } from "next";
import { EXAM_CATEGORIES, EXAM_REGISTRY } from "@/data/catalog";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const STATIC_TRUST_ROUTES = ["/about", "/changelog"];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = Array.from(
    new Set([
      ...EXAM_CATEGORIES.map((c) => c.href),
      ...EXAM_REGISTRY.map((e) => e.href),
      ...STATIC_TRUST_ROUTES,
    ]),
  );

  return [
    { url: `${SITE_URL}/` },
    ...routes.map((path) => ({ url: `${SITE_URL}${path}` })),
  ];
}
