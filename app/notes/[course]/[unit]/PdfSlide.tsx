"use client";

import { useEffect, useRef, useState } from "react";
import { pdfTimeout, usePdfDocument } from "@/components/usePdfDocument";

export default function PdfSlide({
  file, page, title, summary, text,
}: {
  file: string;
  page: number;
  title: string;
  summary: string;
  text: boolean;
}) {
  return <Slide key={file} {...{ file, page, title, summary, text }} />;
}

function Slide({ file, page, title, summary, text }: {
  file: string; page: number; title: string; summary: string; text: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [attempt, retry] = useState(0);
  const { doc, error: loadError } = usePdfDocument(file, attempt);
  const [renderError, setRenderError] = useState(false);
  const [content, setContent] = useState<{ page: number; value: string }>();
  const [rendered, setRendered] = useState(-1);

  useEffect(() => {
    if (!doc) return;
    let active = true;
    let render: import("pdfjs-dist").RenderTask | undefined;
    async function draw() {
      const slide = await doc!.getPage(page + 1);
      if (!active) return;
      if (text) {
        const perms = await doc!.getPermissions();
        const { PermissionFlag } = await import("pdfjs-dist/legacy/build/pdf.mjs");
        let value = "";
        if (!perms || perms.includes(PermissionFlag.COPY)) {
          const data = await slide.getTextContent();
          value = data.items.map((t) =>
            "str" in t ? t.str + (t.hasEOL ? "\n" : " ") : "",
          ).join("").trim();
        }
        if (active) setContent({ page, value });
        return;
      }
      const size = slide.getViewport({ scale: 1 });
      const viewport = slide.getViewport({ scale: 1800 / Math.max(size.width, size.height) });
      const buffer = document.createElement("canvas");
      buffer.width = Math.ceil(viewport.width);
      buffer.height = Math.ceil(viewport.height);
      render = slide.render({ canvas: buffer, viewport });
      await render.promise;
      if (!active || !canvas.current) return;
      const target = canvas.current;
      target.width = buffer.width;
      target.height = buffer.height;
      const context = target.getContext("2d");
      if (!context) throw new Error("Canvas unavailable");
      context.drawImage(buffer, 0, 0);
      setRendered(page);
    }
    void pdfTimeout(draw()).catch(() => {
      if (active) { active = false; render?.cancel(); setRenderError(true); }
    });
    return () => { active = false; render?.cancel(); };
  }, [doc, page, text]);

  if (loadError || renderError) return (
    <div role="alert">
      <p>Preview could not finish loading.</p>
      <button onClick={() => {
        setRenderError(false); setRendered(-1); setContent(undefined);
        retry((n) => n + 1);
      }}>Retry preview</button>{" "}
      <a style={{ color: "white" }} href={file.split("#")[0] + "#page=" + (page + 1)}
        target="_blank" rel="noopener noreferrer">Open lecture PDF ↗</a>
    </div>
  );

  return <>
    {text ? (
      <pre>{content?.page === page
        ? content.value || "Unit summary\n\n" + summary + "\n\nSelect Slide for the original page."
        : <span role="status">Loading text…</span>}</pre>
    ) : rendered !== page && <p role="status">Loading page {page + 1}…</p>}
    <canvas ref={canvas} aria-label={title + " page " + (page + 1)}
      style={{ width: "100%", height: "auto", display: !text && rendered === page ? "block" : "none" }} />
  </>;
}
