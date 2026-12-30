import { createOgImage, OG_SIZE } from "@/lib/ogImage";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "USCIS READING TEST · REV. 08/08",
    title: "45 USCIS Reading Test Sentences",
    subtitle: "100% official 64-word vocabulary, 0.75x slow audio, word tap, content highlights & PDF.",
    accent: "#1D4ED8",
  });
}
