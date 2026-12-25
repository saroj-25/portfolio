"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUp, ChevronDown, ChevronRight, FileText, Folder, FolderOpen, Grid2X2, Home, List, Search, X } from "lucide-react";
import type { ExplorerNode } from "@/data/explorerTypes";
import PdfViewer from "@/components/PdfViewer";
import ExplorerQuestions from "./ExplorerQuestions";
import s from "./explorer.module.css";

type Item = { node: ExplorerNode; parents: string[] };
function indexTree(root: ExplorerNode) {
  const index = new Map<string, Item>();
  function visit(node: ExplorerNode, parents: string[]) {
    index.set(node.id, { node, parents });
    node.children?.forEach((child) => visit(child, [...parents, node.id]));
  }
  visit(root, []);
  return index;
}
function embeddedUrl(path: string) {
  const [base, hash] = path.split("#");
  return base + (base.includes("?") ? "&" : "?") + "embed=1" + (hash ? "#" + hash : "");
}
export default function StudyExplorer({ root }: { root: ExplorerNode }) {
  const index = useMemo(() => indexTree(root), [root]);
  const [folder, setFolder] = useState(root.id);
  const [selected, setSelected] = useState("");
  const [expanded, setExpanded] = useState(new Set([root.id]));
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [preview, setPreview] = useState(true);
  const previewRef = useRef<HTMLElement>(null);
  const [position, setPosition] = useState(0);
  const [length, setLength] = useState(1);
  useEffect(() => {
    function restore() {
      const params = new URLSearchParams(location.hash.slice(1));
      const target = index.get(params.get("folder") || root.id);
      const id = target?.node.kind === "folder" ? target.node.id : root.id;
      const file = params.get("file") || "";
      setFolder(id);
      setSelected(index.has(file) && index.get(file)?.parents.at(-1) === id ? file : "");
      setExpanded((old) => new Set([...old, ...(index.get(id)?.parents || []), id]));
      setQuery("");
      const pos = Number(window.history.state?.studyExplorerIndex) || 0;
      setPosition(pos);
      setLength((n) => Math.max(n, pos + 1));
    }
    restore();
    window.addEventListener("popstate", restore);
    window.addEventListener("hashchange", restore);
    return () => {
      window.removeEventListener("popstate", restore);
      window.removeEventListener("hashchange", restore);
    };
  }, [index, root.id]);
  const current = index.get(folder)?.node || root;
  const chosen = index.get(selected)?.node;
  const crumbs = [...(index.get(folder)?.parents || []), folder];
  useEffect(() => {
    if (selected && preview && window.matchMedia("(max-width: 1119px)").matches) {
      previewRef.current?.scrollIntoView({ block: "start", behavior: "auto" });
    }
  }, [selected, preview]);
  function url(id: string, file = "") {
    const params = new URLSearchParams();
    if (id !== root.id) params.set("folder", id);
    if (file) params.set("file", file);
    return location.pathname + location.search + (params.size ? "#" + params.toString() : "");
  }
  function navigate(id: string, file = "") {
    if (!index.has(id)) return;
    if (id !== folder) {
      const next = position + 1;
      window.history.pushState({ studyExplorerIndex: next }, "", url(id, file));
      setPosition(next);
      setLength(next + 1);
    } else window.history.replaceState({ ...window.history.state, studyExplorerIndex: position }, "", url(id, file));
    setFolder(id);
    setSelected(file);
    setQuery("");
    setExpanded((old) => new Set([...old, ...(index.get(id)?.parents || []), id]));
  }
  function choose(node: ExplorerNode) {
    if (node.kind === "folder") navigate(node.id);
    else {
      const parent = index.get(node.id)?.parents.at(-1) || folder;
      navigate(parent, node.id);
      setPreview(true);
    }
  }
  function toggle(id: string) {
    setExpanded((old) => {
      const next = new Set(old);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }
  const results = query.trim()
    ? Array.from(index.values()).filter(({ node, parents }) =>
        parents.includes(folder) && node.name.toLowerCase().includes(query.trim().toLowerCase())).map((x) => x.node)
    : current.children || [];
  function tree(node: ExplorerNode, depth: number) {
    const dirs = node.children?.filter((n) => n.kind === "folder") || [];
    const isOpen = expanded.has(node.id);
    return <div key={node.id}>
      <div className={s.treeRow} style={{ paddingLeft: 8 + depth * 15 }}>
        {dirs.length ? <button className={s.chevron} aria-label={(isOpen ? "Collapse " : "Expand ") + node.name}
          aria-expanded={isOpen} onClick={() => toggle(node.id)}>{isOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}</button> : <span className={s.chevron} />}
        <button className={s.treeName} aria-current={folder === node.id ? "page" : undefined} onClick={() => navigate(node.id)}>
          {folder === node.id ? <FolderOpen size={19} /> : <Folder size={19} />}<span>{node.name}</span>
        </button>
      </div>
      {isOpen && dirs.map((n) => tree(n, depth + 1))}
    </div>;
  }
  return <section className={s.explorer} aria-label="Study file explorer">
    <div className={s.toolbar}>
      <button aria-label="Back" title="Back" disabled={position <= 0} onClick={() => history.back()}><ArrowLeft size={19} /></button>
      <button aria-label="Forward" title="Forward" disabled={position >= length - 1} onClick={() => history.forward()}><ArrowRight size={19} /></button>
      <button aria-label="Up one folder" title="Up" disabled={folder === root.id} onClick={() => navigate(crumbs.at(-2) || root.id)}><ArrowUp size={19} /></button>
      <nav className={s.breadcrumb} aria-label="Folder path">
        {crumbs.map((id, i) => <span key={id}>
          {i > 0 && <ChevronRight size={15} />}
          <button onClick={() => navigate(id)}>{i === 0 && <Home size={16} />}{index.get(id)?.node.name}</button>
        </span>)}
      </nav>
      <label className={s.search}><Search size={17} /><input type="search" placeholder={"Search " + current.name}
        value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search this folder" /></label>
      <button aria-label="Grid view" aria-pressed={view === "grid"} onClick={() => setView("grid")}><Grid2X2 size={18} /></button>
      <button aria-label="List view" aria-pressed={view === "list"} onClick={() => setView("list")}><List size={19} /></button>
    </div>
    <div className={s.body}>
      <aside className={s.sidebar} aria-label="Folder tree"><p>Folders</p>{tree(root, 0)}</aside>
      <div className={s.workspace}>
        <div className={s.heading}><h2>{query ? "Search results" : current.name}</h2><span>{results.length} items</span></div>
        {current.href && <Link className={s.folderLink} href={current.href} prefetch={false}>Open folder page ↗</Link>}
        <div className={s.panes} data-preview={!!(chosen && preview)}>
          <div className={s.files}>
            {results.length === 0 && <p>No matching items.</p>}
            <div className={view === "grid" ? s.grid : s.list}>
              {results.map((node) => {
                const content = <>
                  {node.kind === "folder" ? <Folder className={s.folderIcon} size={view === "grid" ? 38 : 23} /> : <FileText className={s.fileIcon} size={view === "grid" ? 32 : 22} />}
                  <span><strong>{node.name}</strong>{query && <small>{(index.get(node.id)?.parents || []).map((id) => index.get(id)?.node.name).join(" / ")}</small>}</span>
                  {view === "list" && <small className={s.type}>{node.kind === "folder" ? "Folder" : node.kind === "pdf" ? "PDF" : "Document"}</small>}
                </>;
                return node.href ? <Link key={node.id} href={node.href} prefetch={false} className={s.item}
                  data-selected={selected === node.id} onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    e.preventDefault(); choose(node);
                  }} onDoubleClick={() => { if (node.kind !== "folder") window.location.assign(node.href!); }}>
                  {content}
                </Link> : <button key={node.id} className={s.item} data-selected={selected === node.id}
                  onClick={() => choose(node)}>{content}</button>;
              })}
            </div>
          </div>
          {chosen && preview && <section ref={previewRef} className={s.preview} aria-label="File preview">
            <header><strong>{chosen.name}</strong><button aria-label="Close preview" onClick={() => setPreview(false)}><X size={18} /></button></header>
            <div className={s.previewBody}>
              {chosen.kind === "pdf" && chosen.file && <PdfViewer file={chosen.file} title={chosen.name} />}
              {chosen.kind === "questions" && chosen.endpoint && <ExplorerQuestions key={chosen.id} endpoint={chosen.endpoint} />}
              {chosen.kind === "page" && chosen.href && <iframe key={chosen.id} className={s.pageFrame} src={embeddedUrl(chosen.href)} title={chosen.name + " preview"} />}
              {chosen.href && <Link href={chosen.href} prefetch={false}>Open full page ↗</Link>}
            </div>
          </section>}
        </div>
      </div>
    </div>
  </section>;
}
