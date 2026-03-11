import type { ReactNode } from "react";

export function parseDateToISO(dateStr: string): string | undefined {
  const months: Record<string, string> = {
    january: "01",
    february: "02",
    march: "03",
    april: "04",
    may: "05",
    june: "06",
    july: "07",
    august: "08",
    september: "09",
    october: "10",
    november: "11",
    december: "12",
  };

  const match = dateStr.match(/(\w+)\s+(\d{4})/i);
  if (!match) return undefined;

  const month = months[match[1].toLowerCase()];
  const year = match[2];
  return month ? `${year}-${month}-01` : undefined;
}

type RenderArticleContentOptions = {
  enableTables?: boolean;
};

export function renderArticleContent(
  content: string,
  options: RenderArticleContentOptions = {}
): ReactNode[] {
  const { enableTables = false } = options;
  const blocks = content.split(/\n\n+/);
  const elements: ReactNode[] = [];

  blocks.forEach((block, blockIndex) => {
    const trimmed = block.trim();
    if (!trimmed) return;

    if (trimmed.startsWith("## ")) {
      elements.push(
        <h2
          key={blockIndex}
          className="mt-8 text-lg font-semibold text-foreground first:mt-0"
        >
          {trimmed.slice(3)}
        </h2>
      );
      return;
    }

    if (trimmed.match(/^\d+\.\s+/m)) {
      const items = trimmed.split(/\n(?=\d+\.\s+)/).filter(Boolean);
      elements.push(
        <ol
          key={blockIndex}
          className="mt-4 pl-5 list-decimal space-y-2 text-foreground/80"
        >
          {items.map((item, index) => (
            <li key={index}>
              {item.replace(/^\d+\.\s*/, "").replace(/\*\*(.+?)\*\*/g, "$1")}
            </li>
          ))}
        </ol>
      );
      return;
    }

    if (enableTables && trimmed.startsWith("|") && trimmed.includes("|")) {
      const rows = trimmed.split("\n").filter((row) => row.trim());
      const dataRows = rows.filter((row) => !row.includes("---"));
      elements.push(
        <div key={blockIndex} className="mt-4 overflow-x-auto">
          <table className="min-w-full text-sm text-foreground/80">
            <tbody>
              {dataRows.map((row, index) => (
                <tr key={index} className="border-b border-gray-200">
                  {row
                    .split("|")
                    .filter((cell) => cell.trim())
                    .map((cell, cellIndex) => (
                      <td key={cellIndex} className="py-2 pr-4">
                        {cell.trim()}
                      </td>
                    ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      return;
    }

    elements.push(
      <p
        key={blockIndex}
        className="mt-4 text-foreground/80 leading-relaxed first:mt-0"
      >
        {trimmed.replace(/\*\*(.+?)\*\*/g, "$1")}
      </p>
    );
  });

  return elements;
}
