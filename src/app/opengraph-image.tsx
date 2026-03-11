import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Jaxson Robson — Strategy-focused business leader";
export const size = { width: 1200, height: 630 };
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
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#ffffff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <h1
          style={{
            fontSize: 64,
            fontWeight: 600,
            color: "#111827",
            margin: 0,
          }}
        >
          Jaxson Robson
        </h1>
        <p
          style={{
            fontSize: 28,
            color: "#374151",
            marginTop: 16,
            maxWidth: 800,
            textAlign: "center",
            lineHeight: 1.4,
          }}
        >
          Strategy-focused business leader developing expertise in corporate
          growth, operations, and competitive advantage.
        </p>
      </div>
    ),
    { ...size }
  );
}
