"use client";
import { useEffect } from "react";
export default function StudyEmbed() {
  useEffect(() => {
    if (window.parent !== window && new URLSearchParams(location.search).get("embed") === "1") {
      document.documentElement.classList.add("study-embedded");
      return () => document.documentElement.classList.remove("study-embedded");
    }
  }, []);
  return null;
}
