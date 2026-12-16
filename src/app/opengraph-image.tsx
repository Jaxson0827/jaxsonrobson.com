import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name} — ${profile.headline}`;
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
          justifyContent: "center",
          padding: "0 96px",
          backgroundColor: "#ffffff",
          borderLeft: "24px solid #1E3A5F",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 600, color: "#111827" }}>
          {profile.name}
        </div>
        <div style={{ fontSize: 34, color: "#374151", marginTop: 20 }}>
          {profile.headline}
        </div>
        <div style={{ fontSize: 26, color: "#6B7280", marginTop: 12 }}>
          {`${profile.location} · ${profile.website}`}
        </div>
      </div>
    ),
    { ...size }
  );
}
