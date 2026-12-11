import { ImageResponse } from "next/og";
import { SITE_HOST } from "@/lib/meta";
import { SITE_NAME_EN } from "@/lib/site";

export const OG_SIZE = { width: 1200, height: 630 };

export function createOgImage({
  eyebrow = "FREE PRACTICE EXAM",
  title,
  subtitle,
  accent = "#1D4ED8",
}: {
  eyebrow?: string;
  title: string;
  subtitle: string;
  accent?: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0F172A",
          color: "#F8FAFC",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 68px",
          borderTop: `14px solid ${accent}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                background: "#EA580C",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                fontWeight: 900,
                color: "#fff",
              }}
            >
              P
            </div>
            <div style={{ fontSize: 30, fontWeight: 900 }}>{SITE_NAME_EN}</div>
          </div>
          <div
            style={{
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: 2.5,
              color: "#FDE68A",
              background: "#1E293B",
              padding: "10px 20px",
              borderRadius: 999,
            }}
          >
            {eyebrow}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 980 }}>
          <div style={{ fontSize: 60, fontWeight: 900, lineHeight: 1.08, letterSpacing: -1 }}>
            {title}
          </div>
          <div style={{ fontSize: 26, color: "#CBD5E1", lineHeight: 1.38 }}>{subtitle}</div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #334155",
            paddingTop: 22,
          }}
        >
          <div style={{ fontSize: 21, fontWeight: 600, color: "#94A3B8" }}>
            Free · No Signup · Statute-Backed Explanations
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: "#F59E0B" }}>{SITE_HOST}</div>
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
