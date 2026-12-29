import { createOgImage, OG_SIZE } from "@/lib/ogImage";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "USCIS ENGLISH TEST · REV. 08/08",
    title: "US Citizenship Reading and Writing Test",
    subtitle: "Free blind-audio dictation, USCIS-style forgiving grading, tablet pad & printable PDF.",
    accent: "#1D4ED8",
  });
}
