"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = { children: ReactNode; className: string };

// Observe the existing artwork in place so the pen, sticky timeline and
// rotated cards keep their original layout. Content is visible without JS.
export default function Reveal({ children, className }: RevealProps) {
  const notebook = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = notebook.current;
    if (!root || !("IntersectionObserver" in window)) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const targets = root.querySelectorAll(".chapter h2 .scribble, .keepsakes, .project-card");
    const pending = new Set(targets);
    let initial = true;
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        pending.delete(target);
        // Leave restored scroll positions and keyboard jumps undisturbed.
        if (!initial && !reduced.matches && !target.matches(":focus-within")) {
          target.setAttribute("data-revealed", "");
        }
      }
      initial = false;
    });

    function syncMotion() {
      if (reduced.matches) {
        observer.disconnect();
        targets.forEach(target => target.removeAttribute("data-revealed"));
      } else {
        initial = true;
        pending.forEach(target => observer.observe(target));
      }
    }

    syncMotion();
    reduced.addEventListener("change", syncMotion);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", syncMotion);
    };
  }, []);

  return <div ref={notebook} className={className}>{children}</div>;
}
