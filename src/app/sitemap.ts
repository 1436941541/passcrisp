import type { MetadataRoute } from "next";
import { REAL_ESTATE_STATES } from "@/data/exams";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const ROUTES = [
  "/real-estate",
  "/real-estate/math-practice-test",
  "/real-estate/vocabulary-quiz",
  ...REAL_ESTATE_STATES.map((s) => `/real-estate/${s.slug}`),
  "/us-citizenship",
  "/us-citizenship/128-civics-questions-test",
  "/us-citizenship/65-20-exemption-practice-test",
  "/about",
  "/changelog",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/` },
    ...ROUTES.map((path) => ({ url: `${SITE_URL}${path}` })),
  ];
}
