import { createOgImage, OG_SIZE } from "@/lib/ogImage";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "65/20 EXEMPTION TRACK",
    title: "USCIS 65/20 Citizenship Practice Test",
    subtitle: "Free simplified civics review for eligible 65+ naturalization applicants.",
    accent: "#15803D",
  });
}
