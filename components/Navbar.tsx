"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { name: "About Me", href: "/about" },
  { name: "Work", href: "/#work" },
  { name: "Testimonials", href: "/#testimonials" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);

  // Close on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll while the drawer is open
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-bg/80 backdrop-blur-md border-b border-line">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          {/* Left: nav links (home) OR back link OR brand on mobile */}
          <div className="flex-1 flex items-center">
            {isHome ? (
              <nav className="hidden md:flex items-center gap-7">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-[13px] text-muted hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
            ) : (
              <Link
                href="/"
                className="hidden md:inline-flex text-[12px] text-muted hover:text-white transition-colors items-center gap-1.5"
              >
                <span aria-hidden>←</span>
                <span>Back to Portfolio</span>
              </Link>
            )}

            {/* Mobile brand (only on non-home) */}
            {!isHome && (
              <Link
                href="/"
                className="md:hidden font-serif-display text-[22px] leading-none"
                aria-label="Home"
              >
                OJ
              </Link>
            )}
          </div>

          {/* Center: monogram on non-home desktop */}
          <div className="hidden md:flex flex-1 items-center justify-center">
            {!isHome && (
              <Link
                href="/"
                className="font-serif-display text-[22px] leading-none hover:opacity-80 transition-opacity"
              >
                OJ
              </Link>
            )}
          </div>

          {/* Right: CTAs (desktop) */}
          <div className="hidden md:flex flex-1 items-center justify-end gap-2.5">
            <Link
              href="/#contact"
              className="pill pill-dark !py-1.5 !px-4 !text-[12px]"
            >
              Book Consultation
            </Link>
            <a
              href="/resume.pdf"
              className="pill pill-dark !py-1.5 !px-4 !text-[12px]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              Resume
            </a>
          </div>

          {/* Right: hamburger (mobile only) */}
          <div className="flex md:hidden flex-1 items-center justify-end">
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen(true)}
              className="w-10 h-10 rounded-full border border-line-strong flex items-center justify-center hover:border-white/40 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        {/* Backdrop */}
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        />

        {/* Panel */}
        <div
          className={`relative h-full w-full bg-[#0a0a0a] flex flex-col transition-transform duration-300 ease-out ${
            open ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          {/* Drawer header */}
          <div className="px-6 h-14 flex items-center justify-between border-b border-line">
            <Link
              href="/"
              className="font-serif-display text-[22px] leading-none"
            >
              OJ
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="w-9 h-9 rounded-full border border-line-strong flex items-center justify-center hover:border-white/40 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Links */}
          <nav className="flex-1 px-6 pt-10 pb-8 flex flex-col gap-2">
            {NAV_LINKS.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-serif-display text-[36px] leading-tight text-white hover:text-accent transition-colors"
                style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA row */}
          <div className="px-6 pb-8 pt-4 border-t border-line flex flex-col gap-3">
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="pill pill-primary justify-center !py-3 !text-[14px]"
            >
              Book Consultation
            </Link>
            <a
              href="/resume.pdf"
              onClick={() => setOpen(false)}
              className="pill pill-dark justify-center !py-3 !text-[14px]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              Resume
            </a>
          </div>
        </div>
      </div>
    </>
  );
}