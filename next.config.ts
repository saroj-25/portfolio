import type { NextConfig } from "next";
import examPdfText from "./data/examPdfText.json";

const nextConfig: NextConfig = {
  trailingSlash: false,
  async headers() {
    const headers = [{ key: "X-Robots-Tag", value: "noindex, follow" }];
    return [
      ...Object.keys(examPdfText).map(source => ({ source, headers })),
      { source: "/notes/question-pdfs/:path*", headers },
      { source: "/notes/syllabus/:file(.*\\.pdf)", headers },
      { source: "/notes/fwu-syllabus/:file(.*\\.pdf)", headers },
    ];
  },
  // Preserve normal Next.js hosting; enable a portable static build for Sites.
  ...(process.env.SITES_EXPORT === "1" ? { output: "export", images: { unoptimized: true } } : {}),
};

export default nextConfig;
