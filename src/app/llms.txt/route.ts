import { EXAM_CATEGORIES, EXAM_REGISTRY } from "@/data/catalog";
import { REAL_ESTATE_STATES } from "@/data/exams";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export async function GET() {
  const realEstateHub = EXAM_CATEGORIES.find((c) => c.id === "real-estate");
  const citizenshipHub = EXAM_CATEGORIES.find((c) => c.id === "us-citizenship");
  const otherHubs = EXAM_CATEGORIES.filter(
    (c) => c.id !== "real-estate" && c.id !== "us-citizenship",
  );

  const coreExams = EXAM_REGISTRY.filter((e) => e.llmsSection === "core");
  const stateExams = EXAM_REGISTRY.filter((e) => e.llmsSection === "real-estate-states");
  const citizenshipExams = EXAM_REGISTRY.filter((e) => e.llmsSection === "us-citizenship");
  const otherExams = EXAM_REGISTRY.filter((e) => e.llmsSection === "other");

  const lines: string[] = [
    "# PassCrisp",
    "",
    "> Free, no-signup U.S. Real Estate and USCIS Citizenship practice exams built from official blueprints, with statute-backed answer rationales and timed simulations.",
    "",
    "## Core Pages",
    `- [PassCrisp Home](${SITE_URL}/): Browse free U.S. real estate license exams and USCIS citizenship practice tests.`,
    ...(realEstateHub
      ? [`- [${realEstateHub.llmsTitle}](${SITE_URL}${realEstateHub.href}): ${realEstateHub.llmsDescription}`]
      : []),
    ...coreExams.map((e) => `- [${e.llmsTitle}](${SITE_URL}${e.href}): ${e.llmsDescription}`),
    ...(citizenshipHub
      ? [`- [${citizenshipHub.llmsTitle}](${SITE_URL}${citizenshipHub.href}): ${citizenshipHub.llmsDescription}`]
      : []),
    ...otherHubs.map((c) => `- [${c.llmsTitle}](${SITE_URL}${c.href}): ${c.llmsDescription}`),
    `- [About PassCrisp](${SITE_URL}/about): Methodology, public-domain blueprint sourcing, and editorial review policy.`,
    `- [Changelog](${SITE_URL}/changelog): Recent exam launches and blueprint updates.`,
    "",
    `## State Real Estate License Practice Exams (${REAL_ESTATE_STATES.length} Priority States — State-Law Only Drill, Statute Citations & Quick Specs)`,
    ...stateExams.map((e) => `- [${e.llmsTitle}](${SITE_URL}${e.href}): ${e.llmsDescription}`),
    "",
    "## U.S. Citizenship Practice Tests",
    ...citizenshipExams.map((e) => `- [${e.llmsTitle}](${SITE_URL}${e.href}): ${e.llmsDescription}`),
  ];

  if (otherExams.length > 0) {
    lines.push(
      "",
      "## Additional Certification Practice Exams",
      ...otherExams.map((e) => `- [${e.llmsTitle}](${SITE_URL}${e.href}): ${e.llmsDescription}`),
    );
  }

  return new Response(lines.join("\n") + "\n", {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
