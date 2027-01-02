import { createOgImage, OG_SIZE } from "@/lib/ogImage";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "USCIS FORM M-1778 · 128 OFFICIAL QUESTIONS",
    title: "US Citizenship Test Audio",
    subtitle:
      "Free zero-login hands-free audio player with 0–15s answer pause, Short Official answers, 0.75x slow speech, Repeat 2x & missed-question loop.",
    accent: "#EA580C",
  });
}
