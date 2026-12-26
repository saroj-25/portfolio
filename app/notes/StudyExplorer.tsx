"use client";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent, type KeyboardEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUp, ChevronDown, ChevronRight, FileText, Folder, FolderOpen, Grid2X2, Home, List, PanelLeftClose, PanelLeftOpen, Columns2, Search, X } from "lucide-react";
import { folderRoute, type ExplorerNode } from "@/data/explorerTypes";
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
type Trail = { entries: string[]; cursor: number };
function folderKey(path: string) {
  const u = new URL(path, window.location.origin);
  const folder = new URLSearchParams(u.hash.slice(1)).get("folder");
  return u.pathname + (folder ? "#folder=" + encodeURIComponent(folder) : "");
}
function readTrail(): Trail {
  try {
    const value = JSON.parse(sessionStorage.getItem("study.explorer.trail") || "null") as Trail | null;
    if (value && Array.isArray(value.entries) && Number.isInteger(value.cursor)) return value;
  } catch { /* Storage is optional. */ }
  return { entries: [], cursor: -1 };
}
function saveTrail(trail: Trail) {
  try { sessionStorage.setItem("study.explorer.trail", JSON.stringify(trail)); } catch { /* Storage is optional. */ }
}
export default function StudyExplorer({ root, initialFolder = "root", folderOnly = false }: { root: ExplorerNode; initialFolder?: string; folderOnly?: boolean }) {
  const router = useRouter();
  const index = useMemo(() => indexTree(root), [root]);
  const [folder, setFolder] = useState(initialFolder);
  const [selected, setSelected] = useState("");
  const [expanded, setExpanded] = useState(new Set([root.id, ...(index.get(initialFolder)?.parents || []), initialFolder]));
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [preview, setPreview] = useState(true);
  const [mobile, setMobile] = useState(false);
  const [mobileFolders, setMobileFolders] = useState(false);
  const explorerRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const panesRef = useRef<HTMLDivElement>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [filesOpen, setFilesOpen] = useState(true);
  const [sidebarWidth, setSidebarWidth] = useState(218);
  const [filesWidth, setFilesWidth] = useState(35);
  const [settingsReady, setSettingsReady] = useState(false);
  const [resizing, setResizing] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 700px)");
    const update = () => setMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  function revealExplorer() {
    if (window.matchMedia("(max-width: 700px)").matches) {
      requestAnimationFrame(() => explorerRef.current?.scrollIntoView({ block: "start" }));
    }
  }
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("study.explorer.panes") || "{}");
      setSidebarOpen(typeof saved.sidebarOpen === "boolean" ? saved.sidebarOpen : !matchMedia("(max-width: 700px)").matches);
      if (typeof saved.sidebarWidth === "number") setSidebarWidth(Math.max(150, Math.min(420, saved.sidebarWidth)));
      if (typeof saved.filesWidth === "number") setFilesWidth(Math.max(20, Math.min(70, saved.filesWidth)));
      if (typeof saved.filesOpen === "boolean") setFilesOpen(saved.filesOpen);
    } catch { /* Browser storage may be unavailable. */ }
    setSettingsReady(true);
  }, []);
  useEffect(() => {
    if (!settingsReady) return;
    try {
      localStorage.setItem("study.explorer.panes", JSON.stringify({ sidebarOpen, sidebarWidth, filesOpen, filesWidth }));
    } catch { /* Keep the controls usable without storage. */ }
  }, [settingsReady, sidebarOpen, sidebarWidth, filesOpen, filesWidth]);
  function resizeStart(e: PointerEvent<HTMLDivElement>, pane: "sidebar" | "files") {
    setResizing(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.dataset.dragging = pane;
    e.preventDefault();
  }
  function resizeMove(e: PointerEvent<HTMLDivElement>, pane: "sidebar" | "files") {
    if (e.currentTarget.dataset.dragging !== pane) return;
    const rect = (pane === "sidebar" ? bodyRef : panesRef).current?.getBoundingClientRect();
    if (!rect) return;
    if (pane === "sidebar") setSidebarWidth(Math.max(150, Math.min(420, rect.width - 320, e.clientX - rect.left)));
    else {
      const min = Math.min(70, Math.max(20, 140 / rect.width * 100));
      const max = Math.max(min, Math.min(70, (rect.width - 310) / rect.width * 100));
      setFilesWidth(Math.max(min, Math.min(max, (e.clientX - rect.left) / rect.width * 100)));
    }
  }
  function resizeEnd(e: PointerEvent<HTMLDivElement>) { delete e.currentTarget.dataset.dragging; setResizing(false); }
  function resizeKey(e: KeyboardEvent<HTMLDivElement>, pane: "sidebar" | "files") {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const step = e.key === "ArrowLeft" ? -1 : 1;
    if (pane === "sidebar") setSidebarWidth((n) => e.key === "Home" ? 150 : e.key === "End" ? 420 : Math.max(150, Math.min(420, n + step * 20)));
    else setFilesWidth((n) => e.key === "Home" ? 20 : e.key === "End" ? 70 : Math.max(20, Math.min(70, n + step * 5)));
  }
  const [position, setPosition] = useState(0);
  const [length, setLength] = useState(1);
  useEffect(() => {
    function restore() {
      const params = new URLSearchParams(location.hash.slice(1));
      const legacyFolder = params.get("folder");
      if (root.id === "root" && legacyFolder && /^(syllabus|questions)(\/|$)/.test(legacyFolder)) {
        const destination = folderRoute(legacyFolder);
        if (destination) {
          const file = params.get("file");
          router.replace(destination + (file ? "#file=" + encodeURIComponent(file) : ""), { scroll: false });
          return;
        }
      }
      const routeFolder = Array.from(index.values()).find((item) => item.node.route === location.pathname)?.node.id;
      const target = index.get(params.get("folder") || routeFolder || initialFolder);
      const id = target?.node.kind === "folder" ? target.node.id : root.id;
      const file = params.get("file") || "";
      setFolder(id);
      setSelected(index.has(file) && index.get(file)?.parents.at(-1) === id ? file : "");
      setExpanded((old) => new Set([...old, ...(index.get(id)?.parents || []), id]));
      setQuery("");
      const key = folderKey(location.href);
      const trail = readTrail();
      let pos = trail.entries[trail.cursor] === key ? trail.cursor : trail.entries.lastIndexOf(key);
      if (pos < 0) {
        trail.entries = [...trail.entries.slice(0, trail.cursor + 1), key];
        pos = trail.entries.length - 1;
      }
      trail.cursor = pos;
      saveTrail(trail);
      setPosition(pos);
      setLength(trail.entries.length);
    }
    restore();
    window.addEventListener("popstate", restore);
    window.addEventListener("hashchange", restore);
    return () => {
      window.removeEventListener("popstate", restore);
      window.removeEventListener("hashchange", restore);
    };
  }, [index, root.id, initialFolder, router]);
  const current = index.get(folder)?.node || root;
  const chosen = index.get(selected)?.node;
  const crumbs = [...(index.get(folder)?.parents || []), folder];
  function url(id: string, file = "") {
    const params = new URLSearchParams();
    const route = index.get(id)?.node.route;
    if (!route && id !== root.id) params.set("folder", id);
    if (file) params.set("file", file);
    return (route || "/notes") + (params.size ? "#" + params.toString() : "");
  }
  function navigate(id: string, file = "") {
    if (!index.has(id)) return;
    const nextUrl = url(id, file);
    if (id !== folder) {
      setFilesOpen(true);
      const trail = readTrail();
      const currentKey = folderKey(location.href);
      if (trail.entries[trail.cursor] !== currentKey) {
        trail.entries = [currentKey];
        trail.cursor = 0;
      }
      trail.entries = [...trail.entries.slice(0, trail.cursor + 1), folderKey(nextUrl)];
      trail.cursor = trail.entries.length - 1;
      saveTrail(trail);
      if (nextUrl.split("#")[0] !== location.pathname) router.push(nextUrl, { scroll: false });
      else window.history.pushState(null, "", nextUrl);
      setPosition(trail.cursor);
      setLength(trail.entries.length);
    } else window.history.replaceState({ ...window.history.state, studyExplorerIndex: position }, "", nextUrl);
    setFolder(id);
    setSelected(file);
    setQuery("");
    setMobileFolders(false);
    setExpanded((old) => new Set([...old, ...(index.get(id)?.parents || []), id]));
    revealExplorer();
  }
  function choose(node: ExplorerNode) {
    if (node.kind === "folder") navigate(node.id);
    else if (!folderOnly) {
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
  const foldersVisible = mobile ? mobileFolders : sidebarOpen;
  const reading = mobile && !!(chosen && preview && !folderOnly);
  return <section ref={explorerRef} className={s.explorer} data-resizing={resizing} data-reading={reading} aria-label="Study file explorer">
    <div className={s.toolbar}>
      <button aria-label={foldersVisible ? "Collapse folder sidebar" : "Expand folder sidebar"} title={foldersVisible ? "Collapse folders" : "Expand folders"}
        aria-expanded={foldersVisible} aria-controls="study-folder-sidebar" onClick={() => mobile ? setMobileFolders(!mobileFolders) : setSidebarOpen(!sidebarOpen)}>
        {sidebarOpen ? <PanelLeftClose size={19} /> : <PanelLeftOpen size={19} />}
      </button>
      <button aria-label="Back" title="Back" disabled={position <= 0 && folder === root.id} onClick={() => position > 0 ? history.back() : navigate(crumbs.at(-2) || root.id)}><ArrowLeft size={19} /></button>
      <button aria-label="Forward" title="Forward" disabled={position >= length - 1} onClick={() => history.forward()}><ArrowRight size={19} /></button>
      <button aria-label="Up one folder" title="Up" disabled={folder === root.id} onClick={() => navigate(crumbs.at(-2) || root.id)}><ArrowUp size={19} /></button>
      <nav className={s.breadcrumb} aria-label="Folder path">
        {crumbs.map((id, i) => <span key={id}>
          {i > 0 && <ChevronRight size={15} />}
          <button onClick={() => navigate(id)}>{i === 0 && <Home size={16} />}{index.get(id)?.node.name}</button>
        </span>)}
      </nav>
      <label className={s.search}><Search size={17} /><input type="search" placeholder={"Search " + current.name}
        value={query} onChange={(e) => { if (reading) navigate(folder); setQuery(e.target.value); }} aria-label="Search this folder" /></label>
      {!folderOnly && <><button aria-label="Grid view" aria-pressed={view === "grid"} onClick={() => setView("grid")}><Grid2X2 size={18} /></button>
      <button aria-label="List view" aria-pressed={view === "list"} onClick={() => setView("list")}><List size={19} /></button></>}
    </div>
    <div ref={bodyRef} className={s.body} data-sidebar={foldersVisible}
      style={{ "--sidebar-width": sidebarWidth + "px" } as CSSProperties}>
      {foldersVisible && <>
        <aside id="study-folder-sidebar" className={s.sidebar} aria-label="Folder tree"><p>Folders</p>{tree(root, 0)}</aside>
        <div className={s.sidebarDivider} role="separator" tabIndex={0} aria-label="Resize folder sidebar"
          aria-orientation="vertical" aria-valuemin={150} aria-valuemax={420} aria-valuenow={sidebarWidth}
          onPointerDown={(e) => resizeStart(e, "sidebar")} onPointerMove={(e) => resizeMove(e, "sidebar")}
          onPointerUp={resizeEnd} onPointerCancel={resizeEnd} onLostPointerCapture={resizeEnd} onKeyDown={(e) => resizeKey(e, "sidebar")} />
      </>}
      <div className={s.workspace}>
        <div className={s.heading}><h2>{query ? "Search results" : current.name}</h2><span>{results.length} items</span></div>
        {reading && <button className={s.mobileBack} type="button" onClick={() => navigate(folder)}><ArrowLeft size={18} /> Back to file list</button>}
        {!folderOnly && current.href && <Link className={s.folderLink} href={current.href} prefetch={false}>Open folder page ↗</Link>}
        {!folderOnly && chosen && preview && <div className={s.paneControls}>
          <button type="button" aria-expanded={filesOpen} aria-controls="study-file-list" onClick={() => setFilesOpen(!filesOpen)}>
            <Columns2 size={16} /> {filesOpen ? "Collapse file list" : "Expand file list"}
          </button>
        </div>}
        <div ref={panesRef} className={s.panes} data-preview={!!(chosen && preview)} data-files={filesOpen}
          style={{ "--files-width": filesWidth + "%" } as CSSProperties}>
          {filesOpen && <div id="study-file-list" className={s.files}>
            {results.length === 0 && <p>No matching items.</p>}
            <div className={folderOnly || view === "grid" ? s.grid : s.list}>
              {results.map((node) => {
                const content = <>
                  {node.kind === "folder" ? <Folder className={s.folderIcon} size={view === "grid" ? 38 : 23} /> : <FileText className={s.fileIcon} size={view === "grid" ? 32 : 22} />}
                  <span><strong>{node.name}</strong>{query && <small>{(index.get(node.id)?.parents || []).map((id) => index.get(id)?.node.name).join(" / ")}</small>}</span>
                  {view === "list" && <small className={s.type}>{node.kind === "folder" ? "Folder" : node.kind === "pdf" ? "PDF" : "Document"}</small>}
                </>;
                return node.href ? <Link key={node.id} href={node.href} prefetch={false} className={s.item}
                  data-selected={selected === node.id} onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (folderOnly && node.kind !== "folder")) return;
                    e.preventDefault(); choose(node);
                  }} onDoubleClick={() => { if (node.kind !== "folder") window.location.assign(node.href!); }}>
                  {content}
                </Link> : <button key={node.id} className={s.item} data-selected={selected === node.id}
                  onClick={() => choose(node)}>{content}</button>;
              })}
            </div>
          </div>}
          {!folderOnly && chosen && preview && filesOpen && <div className={s.filesDivider} role="separator" tabIndex={0}
            aria-label="Resize file list and preview" aria-orientation="vertical" aria-valuemin={20} aria-valuemax={70} aria-valuenow={Math.round(filesWidth)}
            title="Drag to resize the file list"
            onPointerDown={(e) => resizeStart(e, "files")} onPointerMove={(e) => resizeMove(e, "files")}
            onPointerUp={resizeEnd} onPointerCancel={resizeEnd} onLostPointerCapture={resizeEnd} onKeyDown={(e) => resizeKey(e, "files")}
            onDoubleClick={() => setFilesWidth(35)} />}
          {!folderOnly && chosen && preview && <section className={s.preview} aria-label="File preview">
            <header><strong>{chosen.name}</strong><div className={s.previewActions}>
              <button type="button" aria-label={filesOpen ? "Collapse file list" : "Expand file list"} title={filesOpen ? "Collapse file list" : "Expand file list"}
                aria-expanded={filesOpen} onClick={() => setFilesOpen(!filesOpen)}><Columns2 size={17} /></button>
              <button aria-label="Close preview" onClick={() => { setPreview(false); setFilesOpen(true); }}><X size={18} /></button>
            </div></header>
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
