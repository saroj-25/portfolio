"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Folder,
  Search,
  FileText,
  ArrowUpRight,
} from "lucide-react";
import type { Entry } from "./library";
import s from "./library.module.css";

const normalize = (v: string) => v.toLowerCase().replace(/[.\-]/g, "");
export default function Library({ items }: { items: Entry[] }) {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("");
  const [sort, setSort] = useState("default");
  const [expanded, setExpanded] = useState(false);
  const words = normalize(query).trim().split(/\s+/);
  const results = items.filter((item) => {
    const text = normalize(
      [item.title, item.folder, item.kind, item.group, item.keywords].join(" "),
    );
    return (
      (!kind || item.kind === kind) &&
      words.every((word) => text.includes(word))
    );
  });
  const filtering = !!(query.trim() || kind);
  function ordered(values: string[]) {
    return sort === "default"
      ? values
      : values.sort(
          (a, b) =>
            a.localeCompare(b, "en", { numeric: true }) *
            (sort === "az" ? 1 : -1),
        );
  }
  const folders = ordered(Array.from(new Set(results.map((x) => x.folder))));
  function reset() {
    setQuery("");
    setKind("");
    setExpanded(false);
  }
  return (
    <section className={s.library} aria-label="Study folders">
      <div className={s.controls}>
        <label className={s.search}>
          <Search size={19} />
          <input
            type="search"
            aria-label="Search all study materials"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a subject, topic, code or year"
          />
        </label>
        <select
          aria-label="Resource type"
          value={kind}
          onChange={(e) => setKind(e.target.value)}
        >
          <option value="">All resources</option>
          {Array.from(new Set(items.map((i) => i.kind))).map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
        <select
          aria-label="Sort folders and resources"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Course order</option>
          <option value="az">Name A–Z</option>
          <option value="za">Name Z–A</option>
        </select>
      </div>
      <div className={s.bar}>
        <span role="status">
          {folders.length} {folders.length === 1 ? "folder" : "folders"} ·{" "}
          {results.length} {results.length === 1 ? "resource" : "resources"}
        </span>
        {filtering ? (
          <button onClick={reset}>Clear filters</button>
        ) : (
          <button onClick={() => setExpanded(!expanded)}>
            {expanded ? "Collapse all" : "Expand all"}
          </button>
        )}
      </div>
      {!results.length && <p>No matches. Try “stack”, “CSC266” or “2081”.</p>}
      <div key={String(expanded) + kind + query}>
        {folders.map((folder) => {
          const rows = results.filter((x) => x.folder === folder);
          return (
            <details
              key={folder}
              className={s.folder}
              open={expanded || filtering}
            >
              <summary>
                <ChevronRight size={16} />
                <Folder size={24} />
                <strong>{folder}</strong>
                <small>{rows.length}</small>
              </summary>
              {Array.from(new Set(rows.map((x) => x.group ?? x.kind))).map(
                (group) => {
                  const files = rows.filter(
                    (x) => (x.group ?? x.kind) === group,
                  );
                  if (sort !== "default")
                    files.sort(
                      (a, b) =>
                        a.title.localeCompare(b.title, "en", {
                          numeric: true,
                        }) * (sort === "az" ? 1 : -1),
                    );
                  return (
                    <details
                      className={s.group}
                      key={group}
                      open={
                        filtering ||
                        expanded ||
                        group === "Notes" ||
                        group === "Syllabus"
                      }
                    >
                      <summary>
                        <ChevronRight size={15} />
                        {group} · {files.length}
                      </summary>
                      {files.map((f) => (
                        <Link key={f.href} href={f.href} prefetch={false}>
                          <FileText size={16} />
                          <span>{f.title}</span>
                          <ArrowUpRight size={16} />
                        </Link>
                      ))}
                    </details>
                  );
                },
              )}
            </details>
          );
        })}
      </div>
    </section>
  );
}
