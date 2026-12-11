import { createOgImage, OG_SIZE } from "@/lib/ogImage";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "REAL ESTATE LICENSE PREP",
    title: "Free Real Estate Exam Practice Tests",
    subtitle: "National principles, verified real estate math, and 10 state-specific license exams.",
    accent: "#1D4ED8",
  });
}
