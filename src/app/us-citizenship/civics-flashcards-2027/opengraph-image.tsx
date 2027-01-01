import { createOgImage, OG_SIZE } from "@/lib/ogImage";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "USCIS FORM M-1778 · 128 OFFICIAL QUESTIONS",
    title: "US Citizenship Test Flashcards",
    subtitle:
      "Free zero-login flip cards, 0.75x oral audio, 65/20 & dynamic officeholder filters, and mirrored double-sided printable PDF.",
    accent: "#EA580C",
  });
}
