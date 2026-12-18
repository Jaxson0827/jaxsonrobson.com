import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name}: ${profile.tagline.join(" ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Rendered at build time: the link preview shown when the site is shared
// on LinkedIn, iMessage, Slack, etc.
export default async function Image() {
  const [photo, lora, lato] = await Promise.all([
    readFile(join(process.cwd(), "public", profile.photoUrl)),
    readFile(join(process.cwd(), "src/assets/Lora-Bold.woff")),
    readFile(join(process.cwd(), "src/assets/Lato-Regular.woff")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 90px",
          backgroundColor: "#F7F7EF",
          color: "#252222",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          {profile.tagline.map((line) => (
            <div key={line} style={{ fontFamily: "Lora", fontSize: 92, lineHeight: 1.12 }}>
              {line}
            </div>
          ))}
          <div
            style={{
              fontFamily: "Lato",
              fontSize: 26,
              letterSpacing: 7,
              textTransform: "uppercase",
              color: "#5E5A55",
              marginTop: 44,
            }}
          >
            {profile.name}
          </div>
        </div>
        <img
          src={`data:image/jpeg;base64,${photo.toString("base64")}`}
          alt=""
          width={300}
          height={300}
          style={{ borderRadius: 9999 }}
        />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Lora", data: lora, weight: 700 },
        { name: "Lato", data: lato, weight: 400 },
      ],
    }
  );
}
