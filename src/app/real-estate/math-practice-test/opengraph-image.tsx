import { createOgImage, OG_SIZE } from "@/lib/ogImage";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage({
    eyebrow: "REAL ESTATE MATH PREP",
    title: "Free Real Estate Math Practice Test",
    subtitle: "40 verified problems, 7 formula drills, trap autopsy, scratchpad calculators & printable PDFs.",
    accent: "#EA580C",
  });
}
