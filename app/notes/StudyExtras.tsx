"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export default function StudyExtras({ children }: { children: ReactNode }) {
  const path = usePathname();
  if (/^\/notes\/questions\/tu-bca\/(c-programming|dbms)(\/\d+)?\/?$/.test(path)) return null;
  if (/^\/notes\/dsa\/(tu|fwu)\/(csit|bca)\/unit-\d+\/?$/.test(path)) return null;
  return children;
}
