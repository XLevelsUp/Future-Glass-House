import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

// The preview card shown when the site is shared on WhatsApp, Facebook, LinkedIn, X, etc.
export const alt = `${siteConfig.name} — Your house, built in glass.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #edf6fa 0%, #d4eef8 55%, #b3d5f1 100%)",
          color: "#152026",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 700, color: "#1b3d59" }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: "#04b3dd" }} />
          {siteConfig.name.toUpperCase()}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>Your house,</div>
          <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2, color: "#6a97c0" }}>built in glass.</div>
          <div style={{ marginTop: 28, fontSize: 26, color: "#1b3d59" }}>
            Toughened glass · Automatic doors · Partitions · Staircases · Railings · Showers
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#1b3d59" }}>
          <span>{siteConfig.locality}</span>
          <span>{siteConfig.phone}</span>
        </div>
      </div>
    ),
    size,
  );
}
