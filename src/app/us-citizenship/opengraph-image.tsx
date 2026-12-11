import { createOgImage, OG_SIZE } from "@/lib/ogImage";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "USCIS 2025/2026 CIVICS",
    title: "Free U.S. Citizenship Practice Test",
    subtitle: "Updated 128-question naturalization civics test · 12/20 passing score · No signup.",
    accent: "#1D4ED8",
  });
}
