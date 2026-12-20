import { ImageResponse } from "next/og";

export const alt =
  "Joyas Jose — Digital Marketer & Meta Ads Specialist in Idukki, Kerala";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "76px 80px",
          background:
            "linear-gradient(135deg, #0d1118 0%, #07080a 55%, #131a0c 100%)",
          color: "#f3f0e8",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                background: "#c9f56a",
              }}
            />
            <div
              style={{
                fontSize: 24,
                fontWeight: 600,
                letterSpacing: 4,
                textTransform: "uppercase",
              }}
            >
              Joyas Jose
            </div>
          </div>
          <div
            style={{
              fontSize: 20,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#98a0aa",
            }}
          >
            Idukki · Kerala
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2,
              maxWidth: 980,
            }}
          >
            <span>I turn ad spend into&nbsp;</span>
            <span style={{ color: "#c9f56a" }}>measurable growth.</span>
          </div>
          <div
            style={{
              marginTop: 34,
              fontSize: 28,
              color: "#98a0aa",
            }}
          >
            Digital Marketer · Meta Ads Specialist
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: 28,
            fontSize: 22,
            color: "#b8bec7",
          }}
        >
          <span>Meta Ads · SEO · Social Media · YouTube Marketing</span>
          <span style={{ color: "#c9f56a", fontWeight: 600 }}>
            Open to projects
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
