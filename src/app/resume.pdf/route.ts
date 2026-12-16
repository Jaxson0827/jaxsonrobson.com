import { createElement, type ReactElement } from "react";
import { renderToBuffer, type DocumentProps } from "@react-pdf/renderer";
import ResumeDocument from "@/components/ResumeDocument";
import { profile } from "@/content/profile";

// Rendered once at build time and served as a static file, so the PDF
// always matches src/content/profile.ts and costs nothing per download.
export const dynamic = "force-static";

export async function GET() {
  const pdf = await renderToBuffer(
    createElement(ResumeDocument) as unknown as ReactElement<DocumentProps>
  );

  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${profile.pdfFileName}"`,
    },
  });
}
