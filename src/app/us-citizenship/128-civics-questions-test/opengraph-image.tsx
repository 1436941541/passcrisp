import { createOgImage, OG_SIZE } from "@/lib/ogImage";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "USCIS FORM M-1778",
    title: "USCIS 128-Question Civics Practice Test",
    subtitle: "Free no-signup practice with 12/20 early-stop rules for Form N-400 filers.",
    accent: "#EA580C",
  });
}
