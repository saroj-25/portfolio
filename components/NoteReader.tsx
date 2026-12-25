"use client";
import PdfViewer from "@/components/PdfViewer";
import { useId, useRef, useState } from "react";
export default function NoteReader({
  file,
  title,
}: {
  file: string;
  title: string;
}) {
  const readerId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(true);
  const [teaching, setTeaching] = useState(false);
  return (
    <div className="note-reader">
      <div className="note-reader-actions">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={readerId}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close reader" : "Read PDF here"}
        </button>
        <button
          type="button"
          onClick={() => {
            setTeaching(true);
            dialog.current?.showModal();
          }}
        >
          Classroom view
        </button>
        <a href={file} target="_blank" rel="noopener noreferrer">
          Open PDF ↗
        </a>
        <a href={file} download>
          Download PDF ↓
        </a>
      </div>
      <p className="note-reader-help">
        Use the PDF controls to navigate and zoom. If the reader does not
        display on your device, choose Open PDF or Download PDF.
      </p>
      <div id={readerId} hidden={!open}>
        {open && (
          <PdfViewer file={file} title={title} />
        )}
      </div>
      <dialog
        className="lecture-screen"
        ref={dialog}
        onClose={() => setTeaching(false)}
        aria-label={title + " classroom view"}
      >
        <div className="note-reader-actions">
          <strong>{title}</strong>
          <button type="button" onClick={() => dialog.current?.close()}>
            Exit classroom
          </button>
        </div>
        {teaching && (
          <PdfViewer file={file} title={title + " classroom"} />
        )}
      </dialog>
    </div>
  );
}
