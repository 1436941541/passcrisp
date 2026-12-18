import { createOgImage, OG_SIZE } from "@/lib/ogImage";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "REAL ESTATE VOCABULARY PREP",
    title: "Free Real Estate Vocabulary Quiz",
    subtitle: "200 national licensing terms, 50 exam scenarios, Flashcards + Reverse, Match, Type & clean print sheets.",
    accent: "#1D4ED8",
  });
}
