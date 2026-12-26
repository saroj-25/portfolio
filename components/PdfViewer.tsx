"use client";

import { useEffect, useRef, useState } from "react";
import { pdfTimeout, usePdfDocument } from "./usePdfDocument";
import s from "./pdf-viewer.module.css";

export default function PdfViewer({ file, title }: { file: string; title: string }) {
  return <Viewer key={file} file={file} title={title} />;
}

function Viewer({ file, title }: { file: string; title: string }) {
  const source = file.split("#")[0];
  const initial = Math.max(1, Number(file.match(/[#&]page=([0-9]+)/)?.[1]) || 1);
  const [page, setPage] = useState(initial);
  const [zoom, setZoom] = useState(100);
  const [attempt, retry] = useState(0);
  const { doc, error: loadError } = usePdfDocument(file, attempt);
  const [renderError, setRenderError] = useState(false);
  const [width, setWidth] = useState(0);
  const [ready, setReady] = useState(false);
  const area = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (doc) setPage((n) => Math.min(n, doc.numPages));
  }, [doc]);

  useEffect(() => {
    const el = area.current;
    if (!el) return;
    let frame = 0;
    let lastWidth = 0;
    const measure = (measured: number) => {
      if (!Number.isFinite(measured) || measured <= 0) return;
      const next = Math.floor(measured);
      if (next === lastWidth) return;
      lastWidth = next;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setWidth(next));
    };
    const padding = getComputedStyle(el);
    const measureElement = () => measure(
      el.clientWidth - parseFloat(padding.paddingLeft) - parseFloat(padding.paddingRight),
    );
    measureElement();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measureElement);
      return () => {
        window.removeEventListener("resize", measureElement);
        cancelAnimationFrame(frame);
      };
    }
    const observer = new ResizeObserver(([entry]) => measure(entry.contentRect.width));
    observer.observe(el);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  useEffect(() => {
    if (!doc || !width) return;
    let live = true;
    let render: import("pdfjs-dist").RenderTask | undefined;
    async function draw() {
      const sheet = await doc!.getPage(page);
      if (!live) return;
      const base = sheet.getViewport({ scale: 1 });
      const viewport = sheet.getViewport({ scale: width / base.width * zoom / 100 });
      const ratio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(16000000 / (viewport.width * viewport.height)));
      const buffer = document.createElement("canvas");
      buffer.width = Math.ceil(viewport.width * ratio);
      buffer.height = Math.ceil(viewport.height * ratio);
      render = sheet.render({ canvas: buffer, viewport, transform: [ratio, 0, 0, ratio, 0, 0] });
      await render.promise;
      if (!live || !canvas.current) return;
      const target = canvas.current;
      target.width = buffer.width;
      target.height = buffer.height;
      target.style.width = viewport.width + "px";
      target.style.height = viewport.height + "px";
      const context = target.getContext("2d");
      if (!context) throw new Error("Canvas unavailable");
      context.drawImage(buffer, 0, 0);
      setReady(true);
      setRenderError(false);
    }
    void pdfTimeout(draw()).catch(() => {
      if (live) { live = false; render?.cancel(); setRenderError(true); }
    });
    return () => { live = false; render?.cancel(); };
  }, [doc, page, zoom, width]);

  useEffect(() => { area.current?.scrollTo(0, 0); }, [page]);

  const count = doc?.numPages || 1;
  const error = loadError || renderError;
  function retryLoading() {
    setRenderError(false);
    setReady(false);
    retry((n) => n + 1);
  }
  return <section className={s.viewer} aria-label={title + " PDF viewer"}>
    <div className={s.tools}>
      <button type="button" aria-label="Previous PDF page" disabled={!doc || page <= 1} onClick={() => setPage(page - 1)}>←</button>
      <span aria-live="polite">{doc ? page + " / " + count : "PDF"}</span>
      <button type="button" aria-label="Next PDF page" disabled={!doc || page >= count} onClick={() => setPage(page + 1)}>→</button>
      <button type="button" aria-label="Zoom out" disabled={zoom <= 50} onClick={() => setZoom(zoom - 25)}>−</button>
      <button type="button" aria-label="Reset zoom" onClick={() => setZoom(100)}>{zoom}%</button>
      <button type="button" aria-label="Zoom in" disabled={zoom >= 200} onClick={() => setZoom(zoom + 25)}>+</button>
      <a href={source} download>Download</a>
      <a href={file} target="_blank" rel="noopener noreferrer">Open PDF ↗</a>
    </div>
    <div className={s.area} data-zoomed={zoom > 100} ref={area}>
      {error ? <div className={s.fallback} role="alert">
        <p>The preview could not finish loading.</p>
        <button type="button" onClick={retryLoading}>Retry preview</button>{" "}
        <a href={file} target="_blank" rel="noopener noreferrer">Open in browser ↗</a>
        <object data={file} type="application/pdf" aria-label={title + " browser PDF viewer"}>
          <p>Use Open in browser or Download above to read this PDF.</p>
        </object>
      </div> : <>
        {!ready && <p role="status">Loading PDF page…</p>}
        <canvas ref={canvas} aria-label={title + " page " + page} style={{ display: ready ? "block" : "none" }} />
      </>}
    </div>
  </section>;
}
