"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { Arrow } from "./Marks";

// Center the complete cards and let the next ones peek in at the edges.
function align(view: number, slide: number) {
  return (view - Math.floor(view / slide) * slide) / 2;
}

export default function WorkCarousel({ children }: { children: ReactNode }) {
  const [viewport, api] = useEmblaCarousel(
    { loop: true, align, breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } } },
    [AutoScroll({ playOnInit: false, speed: .65, startDelay: 0 })],
  );
  const firstPlay = useRef(true);
  const [paused, setPaused] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const pause = () => setPaused(true);
    setPaused(motion.matches);
    motion.addEventListener("change", pause);
    return () => motion.removeEventListener("change", pause);
  }, []);

  useEffect(() => {
    if (!api) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(api.rootNode());
    // A visitor who starts browsing manually stays in control until Resume.
    const pause = () => setPaused(true);
    api.on("pointerDown", pause).on("slideFocusStart", pause);
    return () => {
      observer.disconnect();
      api.off("pointerDown", pause).off("slideFocusStart", pause);
    };
  }, [api]);

  useEffect(() => {
    if (!api) return;
    const sync = () => {
      const scroll = api.plugins().autoScroll;
      if (visible && !document.hidden && !hovered && !paused) {
        // Give the first project time to settle. Resume immediately thereafter.
        scroll.play(firstPlay.current ? 1400 : 0);
        firstPlay.current = false;
      } else {
        scroll.stop();
      }
    };
    sync();
    api.on("reInit", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      api.off("reInit", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [api, visible, hovered, paused]);

  function step(direction: "prev" | "next") {
    if (!api) return;
    api.plugins().autoScroll.stop();
    setPaused(true);
    if (direction === "prev") api.scrollPrev();
    else api.scrollNext();
  }

  return (
    <div className="work-carousel" data-ready={api ? "" : undefined}>
      <div className="work-controls">
        <button type="button" aria-label="Previous project" aria-controls="work-gallery" onClick={() => step("prev")}>
          <Arrow direction="left" />
        </button>
        <button type="button" className="work-playback" aria-controls="work-gallery" onClick={() => setPaused(!paused)}>
          <svg aria-hidden="true" width="14" height="16" viewBox="0 0 14 16" fill="currentColor">
            <path d={paused ? "M2 1L13 8L2 15Z" : "M2 2h3v12H2zM9 2h3v12H9z"} />
          </svg>
          {paused ? "Resume" : "Pause"}
          <span className="sr-only"> automatic scrolling</span>
        </button>
        <button type="button" aria-label="Next project" aria-controls="work-gallery" onClick={() => step("next")}>
          <Arrow direction="right" />
        </button>
      </div>
      <div ref={viewport} className="work-window" id="work-gallery"
        onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
        onPointerLeave={() => setHovered(false)}>
        <div className="gallery">{children}</div>
      </div>
    </div>
  );
}
