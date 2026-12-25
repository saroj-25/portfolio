"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import s from "./study.module.css";
type Entry = { path: string; title: string };
export default function Continue() {
  const path = usePathname(),
    [saved, setSaved] = useState<Entry[]>([]),
    [last, setLast] = useState<Entry>(),
    [failed, setFailed] = useState(false);
  const home = path === "/notes";
  function entry(path: string) {
    return {
      path,
      title:
        document.querySelector("main h1")?.textContent?.trim() ||
        document.title,
    };
  }
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const valid = (e: Entry) =>
          typeof e?.path === "string" &&
          e.path.startsWith("/notes/") &&
          typeof e.title === "string";
        const items = JSON.parse(localStorage.getItem("study.saved") || "[]");
        setSaved(items.filter(valid));
        const prev = JSON.parse(localStorage.getItem("study.last") || "null");
        if (valid(prev)) setLast(prev);
        if (!home)
          localStorage.setItem("study.last", JSON.stringify(entry(path)));
      } catch {
        setFailed(true);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [path, home]);
  function toggle(url: string) {
    const next = saved.some((e) => e.path === url)
      ? saved.filter((e) => e.path !== url)
      : [entry(path), ...saved];
    try {
      localStorage.setItem("study.saved", JSON.stringify(next));
      setSaved(next);
    } catch {
      setFailed(true);
    }
  }
  if (/^\/notes\/questions\/tu-bca\/(c-programming|dbms)(\/\d+)?\/?$/.test(path)) return null;
  if (failed)
    return (
      <small>
        Browser storage is unavailable. Use browser bookmarks instead.
      </small>
    );
  const active = saved.some((e) => e.path === path);
  if (!home)
    return (
      <div className={s.row}>
        <button aria-pressed={active} onClick={() => toggle(path)}>
          {active ? "★ Saved" : "☆ Save page"}
        </button>
        <Link href="/notes#saved">My library</Link>
      </div>
    );
  return (
    <div id="saved">
      {last && (
        <div className={s.row}>
          Continue studying <Link href={last.path}>{last.title} →</Link>
        </div>
      )}
      {saved.length > 0 && (
        <details className={s.panel}>
          <summary>Saved on this device ({saved.length})</summary>
          {saved.map((e) => (
            <div key={e.path} className={s.row}>
              <Link href={e.path}>{e.title}</Link>
              <button onClick={() => toggle(e.path)}>Remove</button>
            </div>
          ))}
        </details>
      )}
    </div>
  );
}
