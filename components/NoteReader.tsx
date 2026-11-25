"use client";
import { useState } from "react";
export default function NoteReader({ file, title }: { file: string; title: string }) {
  const [open, setOpen] = useState(false);
  return <div className="note-reader">
    <div className="note-reader-actions">
      <button type="button" aria-expanded={open} aria-controls="pdf-reader" onClick={() => setOpen(!open)}>{open ? "Close reader" : "Read PDF here"}</button>
      <a href={file} target="_blank" rel="noopener noreferrer">Open PDF ↗</a>
      <a href={file} download>Download PDF ↓</a>
    </div>
    <p className="note-reader-help">The PDF loads when you open the reader. Use your browser’s PDF controls to navigate and zoom. If it does not display on your device, choose Open PDF or Download PDF.</p>
    <div id="pdf-reader" hidden={!open}>
      {open && <iframe src={`${file}#view=FitH`} title={`${title} — PDF notes`} className="note-pdf" />}
    </div>
  </div>;
}
