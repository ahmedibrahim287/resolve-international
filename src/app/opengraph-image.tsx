import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#111111", color: "#FFFFFF", padding: "64px", borderBottom: "12px solid #3FBAC2" }}>
        <div style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "6px", color: "#3FBAC2" }}>RESOLVE INTERNATIONAL</div>
        <div style={{ fontSize: "66px", fontWeight: 900, lineHeight: 1.08 }}>We Digest. We Analyze. We Resolve.</div>
        <div style={{ fontSize: "24px", color: "#CBD5E1" }}>Dubai · Doha · Cairo · London — Experts in Construction Claims &amp; Disputes</div>
      </div>
    ),
    { ...size }
  );
}
