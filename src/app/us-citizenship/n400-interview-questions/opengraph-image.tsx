import { createOgImage, OG_SIZE } from "@/lib/ogImage";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "USCIS FORM N-400 · 01/30/26 & 01/20/25",
    title: "N-400 Interview Questions & Yes/No Guide",
    subtitle: "Free 6-section N-400 question library with Part 11 / Part 9 toggle, audio & M-477 prep notes.",
    accent: "#1D4ED8",
  });
}
