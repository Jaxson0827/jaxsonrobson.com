import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { nameArt } from "@/content/nameArt";
import { profile } from "@/content/profile";

export const alt = `${profile.name}. ${profile.intro}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ART_WIDTH = 620;
const ART_HEIGHT = Math.round((ART_WIDTH * nameArt.height) / nameArt.width);

// Rendered at build time: the link preview shown when the site is shared
// on LinkedIn, iMessage, Slack, etc.
export default async function Image() {
  const photo = (
    await readFile(join(process.cwd(), "public", profile.photoUrl))
  ).toString("base64");
  const archivo = await readFile(
    join(process.cwd(), "src/assets/Archivo-Medium.ttf")
  );

  const art = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${nameArt.width} ${nameArt.height}" width="${ART_WIDTH}" height="${ART_HEIGHT}"><path fill="#E6ECFA" d="${nameArt.letters.join("")}"/></svg>`;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 80px",
          backgroundColor: "#262E87",
          fontFamily: "Archivo",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: ART_WIDTH }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`data:image/svg+xml;base64,${Buffer.from(art).toString("base64")}`}
            alt=""
            width={ART_WIDTH}
            height={ART_HEIGHT}
          />
          <div style={{ fontSize: 34, lineHeight: 1.35, color: "#FFFFFF", marginTop: 44 }}>
            {profile.intro}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/jpeg;base64,${photo}`} alt="" width={340} height={340} />
      </div>
    ),
    { ...size, fonts: [{ name: "Archivo", data: archivo, weight: 500 }] }
  );
}
