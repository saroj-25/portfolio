"use client";

import { useEffect, useState } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";

export const PDF_WORKER = "/pdfjs/pdf.worker-5.4.624.min.mjs";

export function pdfTimeout<T>(promise: Promise<T>, ms = 30000): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("PDF operation timed out")), ms);
    promise.then(
      (value) => { clearTimeout(timer); resolve(value); },
      (error) => { clearTimeout(timer); reject(error); },
    );
  });
}

export function usePdfDocument(file: string, attempt: number) {
  const [doc, setDoc] = useState<PDFDocumentProxy>();
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    let task: ReturnType<typeof import("pdfjs-dist").getDocument> | undefined;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 45000);
    setDoc(undefined);
    setError(false);

    async function load() {
      const source = file.split("#")[0];
      const [pdf, response] = await Promise.all([
        import("pdfjs-dist/legacy/build/pdf.mjs"),
        fetch(source, { signal: controller.signal }),
      ]);
      if (!response.ok) throw new Error("PDF request failed");
      const data = new Uint8Array(await response.arrayBuffer());
      if (!active) return;
      pdf.GlobalWorkerOptions.workerSrc = PDF_WORKER;
      task = pdf.getDocument({ data, isEvalSupported: false, useSystemFonts: true });
      const loaded = await pdfTimeout(task.promise);
      if (active) setDoc(loaded);
    }

    void pdfTimeout(load(), 60000).catch(() => {
      if (active) setError(true);
      active = false;
      controller.abort();
      void task?.destroy().catch(() => {});
    }).finally(() => clearTimeout(timer));

    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
      void task?.destroy().catch(() => {});
    };
  }, [file, attempt]);

  return { doc, error };
}
