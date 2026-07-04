"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** Delay (ms) before animation starts once visible */
  delay?: number;
  /** Vertical offset (px) the element starts from */
  y?: number;
  /** How much of the element must be in view (0-1) before triggering */
  threshold?: number;
  /** Tailwind/className passthrough */
  className?: string;
  /** Render as a different element (defaults to div) */
  as?: keyof React.JSX.IntrinsicElements;
}

/**
 * Wraps children and fades + slides them in the first time they enter the viewport.
 * Uses IntersectionObserver, so it costs nothing for off-screen content.
 * Respects prefers-reduced-motion.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 16,
  threshold = 0.15,
  className = "",
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect reduced motion: just show it.
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setShown(true);
      return;
    }

    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            window.setTimeout(() => setShown(true), delay);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -40px 0px" }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [delay, threshold]);

  const Component = Tag as React.ElementType;

  return (
    <Component
      ref={ref as React.Ref<HTMLElement>}
      className={`reveal ${shown ? "is-visible" : ""} ${className}`.trim()}
      style={{
        // CSS vars consumed by globals.css
        ["--reveal-y" as string]: `${y}px`,
      }}
    >
      {children}
    </Component>
  );
}