"use client";

import { useEffect, useRef } from "react";
import { pagePath, type Point } from "./inkPath";

function measureStroke(path: SVGPathElement, origin: DOMRect) {
  const matrix = path.closest("g")!.getScreenCTM()!;
  const length = path.getTotalLength();
  return {
    path, length,
    point(distance: number) {
      const p = path.getPointAtLength(distance).matrixTransform(matrix);
      return { x: p.x - origin.left, y: p.y - origin.top };
    },
  };
}

const clamp = (n: number) => Math.max(0, Math.min(n, 1));

export default function InkTrail() {
  const line = useRef<SVGPathElement>(null);
  const nib = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trail = line.current!;
    const pen = nib.current!;
    const book = pen.parentElement!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const wave = book.querySelector<SVGSVGElement>(".ink-wave")!;
    const drips = book.querySelector<SVGSVGElement>(".ink-drips")!;
    const splash = book.querySelector<HTMLElement>(".ink-splash")!;
    const gradient = book.querySelector("linearGradient#trail-colors")!;
    const title = book.querySelector<SVGSVGElement>(".lettering")!;
    const paths = Array.from(title.querySelectorAll<SVGPathElement>("[data-stroke]"));
    let strokes: ReturnType<typeof measureStroke>[];
    let total: number, length: number, penSize: number, maxScroll: number;
    let heights: number[] = [];
    let entry: number, exit: number, chapterLeft: number;
    let written = 0;
    let lastFrame = 0;
    let frame = 0;
    let writing = !motion.matches && window.scrollY === 0 && !location.hash;
    let start = performance.now();

    function move({ x, y }: Point, scale: number, angle: number) {
      const room = Math.max(0, innerWidth - x - penSize * scale * .07 - 9);
      const tilt = Math.min(angle, 180 / Math.PI * Math.asin(clamp(room / (penSize * scale))));
      pen.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-100%) rotate(${tilt}deg) scale(${scale})`;
      pen.style.visibility = "visible";
    }

    function splatter() {
      // The drops rise, fan out and fall back into the wave.
      Array.from(splash.children).forEach((drop, i) => {
        const spread = Math.min(95, innerWidth * .062);
        const x = (i - (innerWidth < 800 ? 2 : 5)) * spread / 5;
        const y = -spread * (.45 + (i * 37) % 68 / 100);
        drop.animate([
          { transform: "translate(0,0) scale(.4)", opacity: 0, easing: "ease-out" },
          { transform: `translate(${x * .65}px,${y}px)`, opacity: 1, offset: .45, easing: "ease-in" },
          { transform: `translate(${x}px,8px) scale(.6)`, opacity: 0 },
        ], { duration: 680 + (i * 91) % 300 });
      });
    }

    function measure() {
      const origin = book.getBoundingClientRect();
      strokes = paths.map(path => measureStroke(path, origin));
      total = strokes.reduce((sum, stroke) => sum + stroke.length, 0);
      const last = strokes[strokes.length - 1];
      const route = pagePath(book, last.point(last.length), origin);
      entry = route.entry;
      exit = route.exit;
      chapterLeft = route.chapterLeft;
      trail.setAttribute("d", route.d);
      gradient.setAttribute("y1", String(entry - 8));
      gradient.setAttribute("y2", String(exit + 4));
      splash.style.left = `${route.left}px`;
      splash.style.top = `${route.splashTop}px`;
      length = trail.getTotalLength();

      // Give horizontal strokes some scroll travel on either side of their
      // actual height. Both passes stay monotonic, even around a tight curl.
      const samples = Math.ceil(length / 18);
      const step = Math.min(3, 4 * innerHeight / origin.width);
      const ys = Array.from({ length: samples + 1 }, (_, i) => trail.getPointAtLength(i * length / samples).y);
      heights = [...ys];
      for (let i = 1; i <= samples; i++) heights[i] = Math.max(ys[i], heights[i - 1] + step);
      for (let i = samples - 1; i >= 0; i--) {
        ys[i] = Math.min(ys[i], ys[i + 1] - step);
        heights[i] = (heights[i] + ys[i]) / 2;
      }
      trail.style.strokeDasharray = String(length);
      penSize = pen.offsetHeight;
      maxScroll = Math.max(1, book.offsetHeight - innerHeight);
      render(true);
    }

    function render(snap = false) {
      cancelAnimationFrame(frame);
      frame = 0;
      const now = performance.now();
      const elapsed = now - start;
      const dt = Math.min(40, now - lastFrame);
      lastFrame = now;
      const progress = clamp(elapsed / 2050);
      if (writing && (progress === 1 || scrollY > 1 || motion.matches)) writing = false;
      const reduce = motion.matches;
      wave.classList.toggle("flowing", !reduce && entry > scrollY - 70 && entry < scrollY + innerHeight + 70);
      const growth = clamp((scrollY + innerHeight - exit) / (innerHeight * .68));
      drips.style.transform = reduce ? "" : `scaleY(${.26 + .74 * growth})`;
      if (writing) {
        written = 0;
        pen.classList.remove("in-ink", "over-copy");
        let distance = progress * total;
        for (const stroke of strokes) {
          const { path, length } = stroke;
          path.style.strokeDasharray = String(length);
          path.style.strokeDashoffset = String(length * (1 - clamp(distance / length)));
          if (distance >= 0 && distance < length) {
            move(stroke.point(distance), 1, 37 + 3 * Math.sin(progress * 27));
          }
          distance -= length;
        }
        trail.style.strokeDashoffset = String(length);
        frame = requestAnimationFrame(() => render());
        return;
      }
      if (!title.hasAttribute("data-signed") || paths[0].hasAttribute("style")) {
        paths.forEach(path => path.removeAttribute("style"));
        title.setAttribute("data-signed", "");
      }

      const scroll = reduce ? 0 : clamp(scrollY / maxScroll);
      const end = heights.length - 1;
      const target = heights[0] + (heights[end] - heights[0]) * scroll;
      const i = Math.max(1, heights.findIndex(y => y >= target));
      const portion = (target - heights[i - 1]) / (heights[i] - heights[i - 1]);
      const destination = scroll >= 1 ? length : (i - 1 + portion) * length / end;
      // Ease along the path itself so the nib never cuts across a bend.
      if (snap || reduce || Math.abs(destination - written) < .5) {
        written = destination;
      } else {
        written += (destination - written) * (1 - Math.exp(-dt / 85));
        frame = requestAnimationFrame(() => render());
      }
      trail.style.strokeDashoffset = String(length - written);
      const point = trail.getPointAtLength(written);
      const inside = point.y >= entry && point.y < exit;
      if (!snap && !reduce && inside !== pen.classList.contains("in-ink")
          && Math.abs(point.y - entry) < 100 && entry > scrollY && entry < scrollY + innerHeight) {
        splatter();
      }
      pen.classList.toggle("in-ink", inside);
      const t = clamp(written / Math.min(280, innerWidth * .33));
      const small = innerWidth < 800;
      const scale = Math.min(1, (small ? 100 : Math.min(210, innerWidth * .15)) / penSize);
      const proximity = clamp(Math.min(point.y - entry + 160, exit + innerHeight - point.y) / 160);
      const tilt = (small ? 4 : 13) + proximity * (small ? 15 : 18);
      // A stopped pen should never obscure the words underneath it.
      const overlaps = point.x + penSize * scale * Math.sin(tilt * Math.PI / 180) > chapterLeft
        && point.x < innerWidth - chapterLeft;
      pen.classList.toggle("over-copy", !frame && proximity > 0 && overlaps);
      move(point, 1 - t * (1 - scale), 37 + t * (tilt - 37));
    }

    const requestRender = () => {
      if (!motion.matches && !frame) frame = requestAnimationFrame(() => render());
    };
    function syncMotion() {
      splash.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
      render(true);
    }
    function replay() {
      if (motion.matches) return;
      window.scrollTo({ top: 0, behavior: "instant" });
      title.removeAttribute("data-signed");
      writing = true;
      start = performance.now();
      render();
    }
    const replayButton = book.querySelector(".replay")!;
    replayButton.addEventListener("click", replay);
    const observer = new ResizeObserver(measure);
    measure();
    observer.observe(book);
    observer.observe(title);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", requestRender, { passive: true });
    motion.addEventListener("change", syncMotion);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      replayButton.removeEventListener("click", replay);
      motion.removeEventListener("change", syncMotion);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", requestRender);
    };
  }, []);

  return (
    <>
      <svg aria-hidden="true" className="ink-trail">
        <defs>
          <linearGradient id="trail-colors" gradientUnits="userSpaceOnUse" x1="0" x2="0">
            <stop stopColor="currentColor" />
            <stop offset=".005" stopColor="var(--gold)" />
            <stop offset=".995" stopColor="var(--gold)" />
            <stop offset="1" stopColor="currentColor" />
          </linearGradient>
        </defs>
        <path ref={line} fill="none" stroke="url(#trail-colors)" strokeWidth="1.65" strokeLinecap="round" />
      </svg>
      <div ref={nib} className="pen" aria-hidden="true" />
    </>
  );
}
