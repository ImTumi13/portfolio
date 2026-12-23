"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { whatsappUrl } from "@/data/contact";
import { Arrow, Scribble } from "./Marks";

const sections = ["About", "Journey", "Process", "Work", "Contact"];

export default function Navbar() {
  const home = usePathname() === "/";
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [cvState, setCvState] = useState<"closed" | "open" | "requested">("closed");
  const cvOpen = cvState !== "closed";
  const cvButton = useRef<HTMLButtonElement>(null);
  const cvDropdown = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!cvOpen) return;
    function closeOutside(event: Event) {
      if (!cvDropdown.current?.contains(event.target as Node)) setCvState("closed");
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [cvOpen]);

  function closeCV() {
    setCvState("closed");
    cvButton.current?.focus();
  }

  useEffect(() => {
    setOpen(false);
    const destinations = sections.map(name => document.getElementById(name.toLowerCase()));
    function update() {
      setScrolled(window.scrollY > 15);
      let index = -1;
      destinations.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < innerHeight * 0.43) index = i;
      });
      const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
      setActive(atEnd ? "Contact" : sections[index] || "");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [home]);

  return (
    <header className={`masthead ${scrolled || open ? "raised" : ""}`}
      onKeyDown={e => {
        if (e.key !== "Escape") return;
        if (cvOpen) closeCV();
        else if (open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <div className="navbar">
        <Link href={home ? "#main" : "/"} className="signature" aria-label="Lase, home" onClick={() => setOpen(false)}>Lase<span>.</span></Link>
        {home ? <>
          <button className="menu-button" type="button" ref={menuButton} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
            <span/><span/>
          </button>
          <nav id="main-nav" aria-label="Main" className={open ? "open" : ""}>
            {sections.map(name => (
              <a key={name} href={`#${name.toLowerCase()}`} aria-current={active === name ? "location" : undefined} onClick={() => setOpen(false)}>
                {name}<Scribble />
              </a>
            ))}
          </nav>
        </> : <Link className="back-link" href="/#work"><Arrow direction="left" /> All work</Link>}
        <div className="header-actions">
          <div className="cv-dropdown" ref={cvDropdown}>
            <button type="button" className="button hollow cv-trigger" ref={cvButton}
              aria-expanded={cvOpen} aria-controls="cv-links"
              onClick={() => { setOpen(false); setCvState(cvOpen ? "closed" : "open"); }}>
              CV
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="m3 6 5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div id="cv-links" className="cv-links" hidden={!cvOpen}>
              <a href="/Oluwaseun_Jephthah_CV.pdf" target="_blank" rel="noopener noreferrer" onClick={closeCV}>
                View CV<span className="sr-only"> (PDF, opens in a new tab)</span><Arrow />
              </a>
              <a href="/Oluwaseun_Jephthah_CV.docx" download="Oluwaseun_Jephthah_CV.docx"
                onClick={() => setCvState("requested")}>
                Download CV<span className="sr-only"> (Word document)</span><Arrow direction="down" />
              </a>
              <p role="status" className="cv-status">
                {cvState === "requested" && <>
                  Download requested. If it doesn’t start, {window.self !== window.top
                    ? <><a href="/" target="_blank" rel="noopener noreferrer">open the site in a new tab</a> and try again.</>
                    : "choose View CV to save a PDF."}
                </>}
              </p>
            </div>
          </div>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="button solid header-cta" onClick={() => setOpen(false)}>
            Let’s talk <Arrow />
          </a>
        </div>
      </div>
    </header>
  );
}
