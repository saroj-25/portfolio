import { SITE_URL } from "@/data/seo";
import type { Metadata } from "next";

export function notesMetadata(title: string, description: string, url: string): Metadata {
  return {
    authors: [{ name: "Saroj Bhandari", url: SITE_URL + "/notes/author" }],
    title, description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, type: "website", siteName: "Saroj Bhandari",
      images: [{ url: "/image/profile.webp", alt: "Saroj Bhandari" }],
    },
    twitter: {
      card: "summary", title, description,
      creator: "@saroj_bhandari0", images: ["/image/profile.webp"],
    },
  };
}
