import { createOgImage, OG_SIZE } from "@/lib/ogImage";

export const dynamic = "force-static";
export const alt = "PassCrisp — Free U.S. License & Certification Practice Exams";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "NO SIGNUP · 100% FREE",
    title: "Pass Your U.S. License Exam on the First Try.",
    subtitle:
      "State-specific Real Estate license tests (10 states) and 2025/2026 128-question USCIS Citizenship practice exams.",
    accent: "#EA580C",
  });
}
