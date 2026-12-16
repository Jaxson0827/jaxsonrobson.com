import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name} — ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Rendered at build time: the link preview shown when the site is shared
// on LinkedIn, iMessage, Slack, etc.
export default async function Image() {
  const photo = profile.photoUrl
    ? `data:image/jpeg;base64,${(
        await readFile(join(process.cwd(), "public", profile.photoUrl))
      ).toString("base64")}`
    : null;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 96px",
          backgroundColor: "#ffffff",
          borderLeft: "24px solid #1E3A5F",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo}
            alt=""
            width={300}
            height={300}
            style={{ borderRadius: 9999, border: "6px solid #E5E7EB" }}
          />
        )}
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 72, fontWeight: 600, color: "#111827" }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 32, lineHeight: 1.3, color: "#374151", marginTop: 16 }}>
            {profile.headline}
          </div>
          <div style={{ fontSize: 26, color: "#6B7280", marginTop: 12 }}>
            {`${profile.location} · ${profile.website}`}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
