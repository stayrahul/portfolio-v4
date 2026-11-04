import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Sushant Kushwaha (Rahul Kushwaha) — Full-Stack Software Engineer (@stayrahul)";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          backgroundColor: "#050507",
          padding: "60px 80px",
          fontFamily: "sans-serif",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "20px",
              fontWeight: "bold",
              color: "#ffffff",
            }}
          >
            SK
          </div>
          <span style={{ fontSize: "18px", color: "#a1a1aa", fontFamily: "monospace" }}>
            sushantkushwaha.com.np • rahul.rest • @stayrahul
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              padding: "6px 14px",
              borderRadius: "9999px",
              backgroundColor: "rgba(16, 185, 129, 0.1)",
              border: "1px solid rgba(16, 185, 129, 0.3)",
              color: "#34d399",
              fontSize: "15px",
              fontFamily: "monospace",
            }}
          >
            ● Available for Engineering Contracts & Roles
          </div>

          <h1
            style={{
              fontSize: "62px",
              fontWeight: 800,
              letterSpacing: "-2px",
              lineHeight: 1.1,
              margin: 0,
            }}
          >
            Sushant Kushwaha
          </h1>

          <p
            style={{
              fontSize: "24px",
              color: "#d4d4d8",
              margin: 0,
              maxWidth: "920px",
            }}
          >
            Full-Stack Software Engineer & Product Designer • Formerly Rahul Kushwaha (@stayrahul)
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", gap: "20px", fontSize: "15px", color: "#71717a", fontFamily: "monospace" }}>
            <span>Quest International College (BCSIT)</span>
            <span>•</span>
            <span>15+ Production Builds</span>
            <span>•</span>
            <span>Kathmandu & Lalitpur, Nepal</span>
          </div>

          <span style={{ fontSize: "15px", color: "#a1a1aa", fontFamily: "monospace" }}>
            https://www.rahul.rest
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

