import { createOgImage, OG_SIZE } from "@/lib/ogImage";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "2025/2026 128 QUESTIONS",
    title: "USCIS 128-Question Civics Practice Test",
    subtitle: "Free no-signup practice for Form N-400 filers on or after Oct 20, 2025.",
    accent: "#EA580C",
  });
}
