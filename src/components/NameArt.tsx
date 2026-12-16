import type { CSSProperties } from "react";
import { nameArt } from "@/content/nameArt";

/** Far enough past either side of the artwork to cross any screen. */
const GUIDE_OVERRUN = 12000;

/** The visual half of the page's h1; the text itself lives in an sr-only span. */
export default function NameArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${nameArt.width} ${nameArt.height}`}
      className={`name-art overflow-visible ${className ?? ""}`}
      aria-hidden
      focusable="false"
    >
      {nameArt.guides.map((y) => (
        <line
          key={y}
          className="guide"
          x1={-GUIDE_OVERRUN}
          x2={nameArt.width + GUIDE_OVERRUN}
          y1={y}
          y2={y}
          pathLength={1}
        />
      ))}
      {nameArt.letters.map((d, i) => (
        <path
          key={i}
          className="letter"
          d={d}
          pathLength={1}
          style={{ "--i": i } as CSSProperties}
        />
      ))}
    </svg>
  );
}
