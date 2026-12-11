import { REAL_ESTATE_STATES, STATE_EXAM_MAP } from "@/data/exams";
import { createOgImage, OG_SIZE } from "@/lib/ogImage";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return REAL_ESTATE_STATES.map((s) => ({ slug: s.slug }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const st = STATE_EXAM_MAP[slug];
  return createOgImage({
    eyebrow: st ? `${st.stateCode} REAL ESTATE EXAM` : "REAL ESTATE EXAM",
    title: st ? `Free ${st.stateName} Real Estate Practice Test` : "Real Estate Practice Test",
    subtitle: st
      ? `${st.officialQuestions} Official Qs · ${st.timeLimitLabel} · ${st.passingScore} Pass · Statute Explanations`
      : "Free state-specific license exam practice with explanations.",
    accent: "#EA580C",
  });
}
