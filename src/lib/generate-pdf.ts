import { jsPDF } from "jspdf";

export type PDFNode =
  | { type: "title"; text: string }
  | { type: "subtitle"; text: string }
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "body"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean; start?: number }
  | { type: "table"; headers: string[]; rows: string[][] };

/** Characters outside Windows-1252 that jsPDF's built-in Helvetica can't draw. */
const PDF_REPLACEMENTS: [RegExp, string][] = [
  [/[\u2010\u2011\u2012\u2212]/g, "-"],
  [/[\u2007\u2009\u200A\u202F]/g, " "],
  [/\u200B|\u200C|\u200D|\u2060|\uFEFF/g, ""],
  [/\u2192/g, "->"],
  [/\u2190/g, "<-"],
  [/\u2264/g, "<="],
  [/\u2265/g, ">="],
  [/\u2248/g, "~"],
  [/\u2032/g, "'"],
  [/\u2033/g, '"'],
];
/** The Windows-1252 characters above U+00FF (curly quotes, dashes, bullet, euro and so on). */
const WIN_1252_EXTRAS = new Set(
  "\u20AC\u201A\u0192\u201E\u2026\u2020\u2021\u02C6\u2030\u0160\u2039\u0152\u017D\u2018\u2019\u201C\u201D\u2022\u2013\u2014\u02DC\u2122\u0161\u203A\u0153\u017E\u0178",
);

function pdfText(text: string): string {
  let out = text;
  for (const [pattern, replacement] of PDF_REPLACEMENTS) out = out.replace(pattern, replacement);
  return Array.from(out)
    .map((char) => {
      const code = char.codePointAt(0) ?? 0;
      return code <= 0xff || WIN_1252_EXTRAS.has(char) ? char : "?";
    })
    .join("");
}

export function buildPDF(nodes: PDFNode[]): jsPDF {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const margin = 20;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const contentWidth = pageWidth - margin * 2;
  const lineHeight = (fontSize: number) => fontSize * 0.42;
  let y = margin;

  const checkBreak = (needed: number) => {
    if (y + needed > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
  };

  const setFont = (fontSize: number, style: "normal" | "bold") => {
    doc.setFontSize(fontSize);
    doc.setFont("helvetica", style);
  };

  /** Draws wrapped text line by line so long paragraphs can continue on the next page. */
  const addWrappedText = (
    text: string,
    fontSize: number,
    style: "normal" | "bold",
    indent = 0,
    gapAfter = 3,
    keepWithNext = 0,
  ) => {
    setFont(fontSize, style);
    const lines = doc.splitTextToSize(pdfText(text), contentWidth - indent) as string[];
    const lineH = lineHeight(fontSize);
    checkBreak(Math.min(lines.length, 2) * lineH + keepWithNext);
    for (const line of lines) {
      checkBreak(lineH);
      doc.text(line, margin + indent, y);
      y += lineH;
    }
    y += gapAfter;
  };

  const addListItem = (marker: string, text: string, textIndent: number) => {
    setFont(10, "normal");
    const lines = doc.splitTextToSize(pdfText(text), contentWidth - textIndent) as string[];
    const lineH = lineHeight(10);
    lines.forEach((line, index) => {
      checkBreak(lineH);
      if (index === 0) doc.text(marker, margin + 2, y);
      doc.text(line, margin + textIndent, y);
      y += lineH;
    });
    y += 1.5;
  };

  const addTable = (headers: string[], rows: string[][]) => {
    const fontSize = 9;
    const lineH = lineHeight(fontSize);
    const pad = 1.8;
    const columns = headers.length;
    const styleFor = (header: boolean, column: number) =>
      header || column === 0 ? ("bold" as const) : ("normal" as const);

    // Column widths follow the longest text in each column, capped so no column takes over.
    const natural = headers.map((_, column) => {
      let widest = 0;
      [headers, ...rows].forEach((row, rowIndex) => {
        setFont(fontSize, styleFor(rowIndex === 0, column));
        widest = Math.max(widest, doc.getTextWidth(pdfText(row[column] ?? "")));
      });
      return Math.min(widest + pad * 2, contentWidth * 0.6);
    });
    const minWidth = Math.min(22, contentWidth / columns);
    const scaled = natural.map((width) => Math.max(width, minWidth));
    const total = scaled.reduce((sum, width) => sum + width, 0);
    const widths = scaled.map((width) => (width / total) * contentWidth);
    const xs = widths.map(
      (_, column) => margin + widths.slice(0, column).reduce((sum, width) => sum + width, 0),
    );

    const layout = (cells: string[], header: boolean) =>
      cells.map((cell, column) => {
        setFont(fontSize, styleFor(header, column));
        return doc.splitTextToSize(pdfText(cell), widths[column] - pad * 2) as string[];
      });
    const heightOf = (wrapped: string[][]) =>
      Math.max(1, ...wrapped.map((lines) => lines.length)) * lineH + pad * 2;

    const drawRow = (wrapped: string[][], header: boolean) => {
      const height = heightOf(wrapped);
      if (header) {
        doc.setFillColor(245, 246, 248);
        doc.rect(margin, y, contentWidth, height, "F");
      }
      wrapped.forEach((lines, column) => {
        setFont(fontSize, styleFor(header, column));
        lines.forEach((line, index) => {
          doc.text(line, xs[column] + pad, y + pad + lineH * 0.75 + index * lineH);
        });
      });
      y += height;
      doc.setDrawColor(220, 220, 220);
      doc.line(margin, y, margin + contentWidth, y);
    };

    const header = layout(headers, true);
    const body = rows.map((row) => layout(row, false));
    y += 1;
    checkBreak(heightOf(header) + (body[0] ? heightOf(body[0]) : 0));
    drawRow(header, true);
    for (const row of body) {
      if (y + heightOf(row) > pageHeight - margin) {
        doc.addPage();
        y = margin;
        drawRow(header, true);
      }
      drawRow(row, false);
    }
    y += 6;
  };

  for (const node of nodes) {
    switch (node.type) {
      case "title":
        addWrappedText(node.text, 22, "bold", 0, 2);
        break;

      case "subtitle":
        addWrappedText(node.text, 9, "normal", 0, 8);
        doc.setDrawColor(220, 220, 220);
        doc.line(margin, y - 4, margin + contentWidth, y - 4);
        break;

      case "heading":
        y += 4;
        addWrappedText(node.text, 11, "bold", 0, 2, lineHeight(10) * 2);
        break;

      case "subheading":
        y += 2;
        addWrappedText(node.text, 10, "bold", 0, 2, lineHeight(10) * 2);
        break;

      case "body":
        addWrappedText(node.text, 10, "normal", 0, 3);
        break;

      case "list": {
        const start = node.start ?? 1;
        const markers = node.items.map((_, index) => (node.ordered ? `${start + index}.` : "•"));
        setFont(10, "normal");
        const markerWidth = Math.max(...markers.map((marker) => doc.getTextWidth(marker)));
        node.items.forEach((item, index) => addListItem(markers[index], item, markerWidth + 5));
        y += 1;
        break;
      }

      case "table":
        addTable(node.headers, node.rows);
        break;
    }
  }

  return doc;
}

export function generatePDF(nodes: PDFNode[], filename: string) {
  buildPDF(nodes).save(filename);
}
