import { jsPDF } from "jspdf";

export type PDFNode =
  | { type: "title"; text: string }
  | { type: "subtitle"; text: string }
  | { type: "heading"; text: string }
  | { type: "body"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; headers: [string, string]; rows: [string, string][] };

export function generatePDF(nodes: PDFNode[], filename: string) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const margin = 20;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  const checkBreak = (needed: number) => {
    if (y + needed > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
  };

  const addWrappedText = (
    text: string,
    fontSize: number,
    style: "normal" | "bold",
    indent = 0,
    gapAfter = 3,
  ) => {
    doc.setFontSize(fontSize);
    doc.setFont("helvetica", style);
    const lines = doc.splitTextToSize(text, contentWidth - indent) as string[];
    const lineH = fontSize * 0.42;
    checkBreak(lines.length * lineH + gapAfter);
    doc.text(lines, margin + indent, y);
    y += lines.length * lineH + gapAfter;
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
        addWrappedText(node.text, 11, "bold", 0, 2);
        break;

      case "body":
        addWrappedText(node.text, 10, "normal", 0, 3);
        break;

      case "list":
        for (const item of node.items) {
          addWrappedText(`•  ${item}`, 10, "normal", 5, 2);
        }
        y += 1;
        break;

      case "table": {
        const col2X = margin + contentWidth * 0.45;
        checkBreak(8);
        doc.setFontSize(10);
        doc.setFont("helvetica", "bold");
        doc.text(node.headers[0], margin, y);
        doc.text(node.headers[1], col2X, y);
        y += 5;
        doc.setDrawColor(200, 200, 200);
        doc.line(margin, y - 1, margin + contentWidth, y - 1);
        for (const [c1, c2] of node.rows) {
          checkBreak(7);
          doc.setFont("helvetica", "bold");
          doc.text(c1, margin, y);
          doc.setFont("helvetica", "normal");
          doc.text(c2, col2X, y);
          y += 6;
        }
        y += 3;
        break;
      }
    }
  }

  doc.save(filename);
}
