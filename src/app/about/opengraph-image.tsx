import { createOgImage, OG_SIZE } from "@/lib/ogImage";
import { SITE_NAME } from "@/lib/site";

export const dynamic = "force-static";
export const alt = `About · ${SITE_NAME}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "ABOUT PASSCRISP",
    title: `About ${SITE_NAME}`,
    subtitle: "Public-domain blueprints, statute-backed explanations, and zero paywalls.",
    accent: "#1D4ED8",
  });
}
