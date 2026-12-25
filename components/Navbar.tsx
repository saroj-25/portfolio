"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { MotionToggle } from "./Motion";
const sections = [
  "About",
  "Work",
  "Research",
  "Lab",
  "Experience",
  "Teaching",
  "Contact",
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [compact, setCompact] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const teachingMenu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    };
    const desktop = window.matchMedia("(min-width: 1101px)");
    const resize = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    desktop.addEventListener("change", resize);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
      desktop.removeEventListener("change", resize);
    };
  }, [open]);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setCompact(window.scrollY > 35);
      let current = "";
      for (const section of sections) {
        const element = document.getElementById(section.toLowerCase());
        if (element && element.getBoundingClientRect().top <= 180)
          current = section;
      }
      setActive(current);
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", scroll, { passive: true });
    frame = requestAnimationFrame(update);
    return () => {
      window.removeEventListener("scroll", scroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !teachingMenu.current?.contains(event.target) && teachingMenu.current)
        teachingMenu.current.open = false;
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);
  function closeMenu() {
    if (teachingMenu.current) teachingMenu.current.open = false;
    setOpen(false);
  }
  return (
    <header ref={header} className={`site-header ${compact ? "compact" : ""}`}>
      <div className="nav-wrap">
        <a className="wordmark" href="#home" onClick={closeMenu}>
          <Image className="nav-logo" src="/image/logo-mark.png" alt="" width={40} height={40} sizes="40px" priority />
          <span className="nav-name">Saroj <strong>Bhandari</strong><span className="nav-name-dot" aria-hidden="true">.</span></span>
        </a>
        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={open ? "navigation is-open" : "navigation"}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              closeMenu();
              toggle.current?.focus();
            }
          }}
        >
          {sections.map((s) => s === "Teaching" ? (
            <details className="teaching-menu" key={s} ref={teachingMenu} onKeyDown={(e) => {
              if (e.key === "Escape" && teachingMenu.current?.open) {
                e.stopPropagation();
                teachingMenu.current.open = false;
                teachingMenu.current.querySelector("summary")?.focus();
              }
            }}>
              <summary>Teaching <ChevronDown size={15} aria-hidden="true" /></summary>
              <div className="teaching-menu-panel">
                <a href="/#teaching" onClick={closeMenu}>Teaching overview</a>
                <Link href="/notes" onClick={closeMenu}>Study notes</Link>
              </div>
            </details>
          ) : (
            <a
              key={s}
              aria-current={active === s ? "location" : undefined}
              href={`#${s.toLowerCase()}`}
              onClick={closeMenu}
            >
              {s}
            </a>
          ))}
        </nav>
        <div className="nav-controls">
          <MotionToggle />
          <button
            ref={toggle}
            className="menu-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="main-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
