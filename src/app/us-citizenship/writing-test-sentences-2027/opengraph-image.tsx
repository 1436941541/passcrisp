import { createOgImage, OG_SIZE } from "@/lib/ogImage";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "USCIS WRITING TEST · REV. 08/08",
    title: "50 USCIS Writing Test Sentences",
    subtitle: "100% official 75-word vocabulary, audio dictation, tablet handwriting pad & printable PDF.",
    accent: "#1D4ED8",
  });
}
