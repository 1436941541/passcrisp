import { createOgImage, OG_SIZE } from "@/lib/ogImage";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "USCIS FORM N-400 · 54 CORE TERMS",
    title: "N-400 Definitions & Audio Flashcards",
    subtitle: "Plain-English meanings, confusing-term ladders, 0.75x audio & printable PDF view.",
    accent: "#059669",
  });
}
