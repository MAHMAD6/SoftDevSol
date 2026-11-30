import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "SoftDevSol | Custom Software Development Company";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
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
          background: "linear-gradient(135deg, #ffffff 55%, #ede4fd 100%)",
          color: "#000",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 999,
              border: "4px solid #5E0ED7",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: 18, height: 18, borderRadius: 999, background: "#5E0ED7" }} />
          </div>
          <div style={{ fontSize: 30, letterSpacing: 6, fontWeight: 700 }}>SOFTDEVSOL</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 96, fontWeight: 800, lineHeight: 0.9 }}>
          <span>PRACTICAL SOFTWARE.</span>
          <span>GLOBAL DELIVERY.</span>
        </div>
        <div style={{ fontSize: 28, letterSpacing: 4, color: "#5E0ED7", fontWeight: 700 }}>
          CUSTOM SOFTWARE · WEB · MOBILE · AI
        </div>
      </div>
    ),
    size,
  );
}
