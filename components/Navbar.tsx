"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Arrow, Scribble } from "./Marks";

const sections = ["About", "Journey", "Process", "Work", "Contact"];

export default function Navbar() {
  const home = usePathname() === "/";
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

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
        if (e.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <div className="navbar">
        <Link href={home ? "#main" : "/"} className="signature" aria-label="ImLase, home" onClick={() => setOpen(false)}>ImLase<span>.</span></Link>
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
        <Link href={home ? "#contact" : "/#contact"} className="button solid header-cta" onClick={() => setOpen(false)}>Let’s talk <Arrow /></Link>
      </div>
    </header>
  );
}
