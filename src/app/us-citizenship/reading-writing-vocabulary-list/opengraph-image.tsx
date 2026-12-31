import { createOgImage, OG_SIZE } from "@/lib/ogImage";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "USCIS ENGLISH VOCABULARY · REV. 08/08",
    title: "USCIS Reading & Writing Vocabulary Lists",
    subtitle:
      "All 64 Reading & 75 Writing entries (98 unique), 0.75x audio, mastery tracker & 4 PDF print layouts.",
    accent: "#1D4ED8",
  });
}
