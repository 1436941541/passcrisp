import { createOgImage, OG_SIZE } from "@/lib/ogImage";
import { SITE_NAME } from "@/lib/site";

export const dynamic = "force-static";
export const alt = `Changelog · ${SITE_NAME}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "CHANGELOG",
    title: `${SITE_NAME} Updates`,
    subtitle: "New state license exams, blueprint updates, and practice features.",
    accent: "#15803D",
  });
}
