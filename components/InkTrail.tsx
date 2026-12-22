"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number };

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

// Place curls in the margins beside each new chapter. Measuring the real
// content keeps the line in place as fonts load and project cards reflow.
function pagePath(start: Point, page: DOMRect, chapters: DOMRect[], end: DOMRect) {
  const w = page.width;
  const narrow = w < 800;
  const margin = narrow ? w - 16 : chapters[0].left - page.left - Math.min(76, w * .065);
  const levels = chapters.map(c => c.top - page.top);
  const bend = levels[0] - 98;
  const right = narrow ? margin : w - margin;
  const sign = narrow ? -1 : 1;
  const loop = narrow ? 14 : 34;
  const startX = Math.min(right, start.x + w * .07);
  let d = `M${start.x},${start.y} C${startX},${start.y - 20} ${right},${start.y + 20} ${right},${start.y + 100}`;
  if (!narrow) {
    d += ` C${right},${bend + 124} ${margin},${bend - 106} ${margin},${levels[0] - 58}`;
  }
  for (const y of levels) {
    d += ` Q${margin - 7 * sign},${y - 9} ${margin + loop * .7 * sign},${y + 2}
      c${loop * sign},8 ${loop * sign},-14 0,-4
      q${-loop * .86 * sign},9 ${-loop * .7 * sign},55`;
  }
  const y = end.bottom - page.top + (narrow ? 96 : 65);
  const x = w / 2 + (narrow ? -1 : 1) * Math.min(245, w * .29);
  return d + ` Q${margin},${y - 55} ${margin + sign * w * .09},${y - 27}
    T${x},${y}`;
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
    const title = book.querySelector<SVGSVGElement>(".lettering")!;
    const paths = Array.from(title.querySelectorAll<SVGPathElement>("[data-stroke]"));
    let strokes: ReturnType<typeof measureStroke>[];
    let total: number, length: number, penSize: number, maxScroll: number;
    let heights: number[] = [];
    let frame = 0;
    let writing = !motion.matches && window.scrollY === 0 && !location.hash;
    let start = performance.now();

    function move({ x, y }: Point, scale: number, angle: number) {
      const room = Math.max(0, innerWidth - x - penSize * scale * .07 - 9);
      const tilt = Math.min(angle, 180 / Math.PI * Math.asin(clamp(room / (penSize * scale))));
      pen.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-100%) rotate(${tilt}deg) scale(${scale})`;
      pen.style.visibility = "visible";
    }

    function measure() {
      const origin = book.getBoundingClientRect();
      strokes = paths.map(path => measureStroke(path, origin));
      total = strokes.reduce((sum, stroke) => sum + stroke.length, 0);
      const last = strokes[strokes.length - 1];
      const chapters = Array.from(book.querySelectorAll<HTMLElement>(".chapter-label"), el => el.getBoundingClientRect());
      const end = book.querySelector(".sign-off")!.getBoundingClientRect();
      trail.setAttribute("d", pagePath(last.point(last.length), origin, chapters, end));
      length = trail.getTotalLength();
      // Build a monotonic scroll map once per layout, with a minimum
      // increment for the horizontal loops and the sweep under the title.
      heights = [];
      const samples = Math.ceil(length / 18);
      for (let i = 0; i <= samples; i++) {
        const y = trail.getPointAtLength(i * length / samples).y;
        heights.push(i ? Math.max(y, heights[i - 1] + 3) : y);
      }
      trail.style.strokeDasharray = String(length);
      penSize = pen.offsetHeight;
      maxScroll = Math.max(1, book.offsetHeight - innerHeight);
      render();
    }

    function render() {
      cancelAnimationFrame(frame);
      const elapsed = performance.now() - start;
      const progress = clamp(elapsed / 2050);
      if (writing && (progress === 1 || scrollY > 1 || motion.matches)) writing = false;
      if (writing) {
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
        frame = requestAnimationFrame(render);
        return;
      }
      if (!title.hasAttribute("data-signed") || paths[0].hasAttribute("style")) {
        paths.forEach(path => path.removeAttribute("style"));
        title.setAttribute("data-signed", "");
      }

      const scroll = motion.matches ? 0 : clamp(scrollY / maxScroll);
      const end = heights.length - 1;
      const target = heights[0] + (heights[end] - heights[0]) * scroll;
      const i = Math.max(1, heights.findIndex(y => y >= target));
      const portion = (target - heights[i - 1]) / (heights[i] - heights[i - 1]);
      const written = scroll >= 1 ? length : (i - 1 + portion) * length / end;
      trail.style.strokeDashoffset = String(length - written);
      const point = trail.getPointAtLength(written);
      const t = clamp(written / Math.min(280, innerWidth * .33));
      const small = innerWidth < 800;
      const scale = Math.min(1, (small ? 100 : Math.min(210, innerWidth * .15)) / penSize);
      move(point, 1 - t * (1 - scale), 37 - t * (small ? 33 : 24));
    }

    const requestRender = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(render);
    };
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
    motion.addEventListener("change", requestRender);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      replayButton.removeEventListener("click", replay);
      motion.removeEventListener("change", requestRender);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", requestRender);
    };
  }, []);

  return (
    <>
      <svg aria-hidden="true" className="ink-trail">
        <path ref={line} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
      </svg>
      <div ref={nib} className="pen" aria-hidden="true" />
    </>
  );
}
