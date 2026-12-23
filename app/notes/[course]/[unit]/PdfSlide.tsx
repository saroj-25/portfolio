"use client";
import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";

export default function PdfSlide({
  file,
  page,
  title,
  summary,
  text,
}: {
  file: string;
  page: number;
  title: string;
  summary: string;
  text: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [doc, setDoc] = useState<PDFDocumentProxy>();
  const [error, fail] = useState(false);
  const [content, setContent] = useState<{ page: number; value: string }>();
  const [rendered, setRendered] = useState(-1);
  useEffect(() => {
    let active = true;
    let task: ReturnType<typeof import("pdfjs-dist").getDocument> | undefined;
    async function load() {
      const pdf = await import("pdfjs-dist");
      if (!active) return;
      pdf.GlobalWorkerOptions.workerSrc = "/pdf-worker.js?v=" + pdf.version;
      task = pdf.getDocument({ url: file, isEvalSupported: false });
      const loaded = await task.promise;
      if (active) setDoc(loaded);
    }
    load().catch(() => {
      if (active) fail(true);
    });
    return () => {
      active = false;
      void task?.destroy();
    };
  }, [file]);
  useEffect(() => {
    if (!doc) return;
    let active = true;
    let render: import("pdfjs-dist").RenderTask | undefined;
    async function draw(pdf: PDFDocumentProxy) {
      const slide = await pdf.getPage(page + 1);
      if (!active) return;
      if (text) {
        const perms = await pdf.getPermissions();
        const { PermissionFlag } = await import("pdfjs-dist");
        let value = "";
        if (!perms || perms.includes(PermissionFlag.COPY)) {
          const data = await slide.getTextContent();
          value = data.items
            .map((t) => ("str" in t ? t.str + (t.hasEOL ? "\n" : " ") : ""))
            .join("")
            .trim();
        }
        if (active) setContent({ page, value });
        return;
      }
      const target = canvas.current;
      if (!target) return;
      const size = slide.getViewport({ scale: 1 });
      const viewport = slide.getViewport({
        scale: 1800 / Math.max(size.width, size.height),
      });
      target.width = Math.ceil(viewport.width);
      target.height = Math.ceil(viewport.height);
      render = slide.render({ canvas: target, viewport });
      await render.promise;
      if (active) setRendered(page);
    }
    draw(doc).catch(() => {
      if (active) fail(true);
    });
    return () => {
      active = false;
      render?.cancel();
    };
  }, [doc, page, text]);
  if (error)
    return (
      <p role="alert">
        Preview unavailable.{" "}
        <a style={{ color: "white" }} href={file + "#page=" + (page + 1)}>
          Open the lecture PDF
        </a>
      </p>
    );
  if (text)
    return (
      <pre>
        {content?.page === page
          ? content.value ||
            "Unit summary\n\n" +
              summary +
              "\n\nSelect Slide for the original page."
          : "Loading text…"}
      </pre>
    );
  return (
    <>
      {rendered !== page && <p role="status">Loading page {page + 1}…</p>}
      <canvas
        ref={canvas}
        aria-label={title + " page " + (page + 1)}
        style={{
          width: "100%",
          height: "auto",
          display: rendered === page ? "block" : "none",
        }}
      />
    </>
  );
}
