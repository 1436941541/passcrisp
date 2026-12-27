import { createOgImage, OG_SIZE } from "@/lib/ogImage";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "USCIS N-400 MOCK SIMULATOR",
    title: "Free N-400 Practice Test (Audio & Yes/No)",
    subtitle: "Blind-audio oral mock, filing-date router, officer rephrase & 4-domain readiness report.",
    accent: "#EA580C",
  });
}
