"use client";

import { useEffect, useState } from "react";

interface SwappingTitleProps {
  words: string[];
  /** ms each word stays visible */
  interval?: number;
  className?: string;
}

/**
 * Cycles through `words` with a fade + slide transition.
 * Renders only one word at a time, so it can be sized by the parent.
 */
export default function SwappingTitle({
  words,
  interval = 2400,
  className = "",
}: SwappingTitleProps) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      // fade out, swap, fade in
      setVisible(false);
      window.setTimeout(() => {
        setIndex((i) => (i + 1) % words.length);
        setVisible(true);
      }, 220);
    }, interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <span
      aria-live="polite"
      className={`relative inline-block ${className}`}
    >
      {/* Reserve width with an invisible word so layout doesn't shift */}
      <span aria-hidden="true" className="invisible">
        {words.reduce((a, b) => (a.length >= b.length ? a : b))}
      </span>

      <span
        className="absolute inset-0 flex items-center transition-all duration-200 ease-out"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(-8px)",
        }}
      >
        {words[index]}
      </span>
    </span>
  );
}