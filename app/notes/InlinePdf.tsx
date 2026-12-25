"use client";
import PdfViewer from "@/components/PdfViewer";
import { useState } from "react";
export default function InlinePdf({ file, title }: { file: string; title: string }) {
  const [open, setOpen] = useState(false);
  return <details className="document-folder" onToggle={(e) => setOpen(e.currentTarget.open)}>
    <summary>{title}</summary>
    {open && <div className="document-content">
      <PdfViewer file={file} title={title} />
      <div className="note-reader-actions">
        <a href={file} target="_blank" rel="noreferrer">Open PDF ↗</a>
        <a href={file.split("#")[0]} download>Download PDF ↓</a>
      </div>
    </div>}
  </details>;
}
