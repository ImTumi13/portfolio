"use client";

import { useRef, useState, type PointerEvent } from "react";

export default function Doodle() {
  const [active, setActive] = useState(false);
  const [drawn, setDrawn] = useState(false);
  const sheet = useRef<SVGSVGElement>(null);
  const line = useRef<SVGPolylineElement | null>(null);

  function draw(event: PointerEvent<SVGSVGElement>) {
    const svg = event.currentTarget;
    if (!event.isPrimary || event.button > 0) return;
    if (event.type === "pointerdown") {
      svg.setPointerCapture(event.pointerId);
      line.current = document.createElementNS(svg.namespaceURI, "polyline") as SVGPolylineElement;
      svg.appendChild(line.current);
      setDrawn(true);
    }
    if (!line.current || !svg.hasPointerCapture(event.pointerId)) return;
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    line.current.points.appendItem(point.matrixTransform(svg.getScreenCTM()!.inverse()));
  }

  function clear() {
    sheet.current?.replaceChildren();
    line.current = null;
    setDrawn(false);
  }

  return (
    <>
      <svg ref={sheet} aria-hidden="true" viewBox="0 0 1000 1000" preserveAspectRatio="none"
        className={`doodles ${active ? "drawing" : ""}`} onPointerDown={draw} onPointerMove={draw}
        onLostPointerCapture={() => { line.current = null; }} />
      <div className="draw-controls">
        {drawn && <button className="cover-control" onClick={clear}>Clear</button>}
        <button className="cover-control" aria-label={active ? "Finish drawing" : "Draw on the page"} aria-pressed={active}
          onClick={() => setActive(!active)} onKeyDown={e => { if (e.key === "Escape") setActive(false); }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" aria-hidden="true">
            {active ? <path d="M4 13l5 5L21 6"/> : <>
              <path d="M2 22l4-14 9-3 4 4-3 9-14 4 7-7M14 4l2-2 6 6-2 2z"/>
              <circle cx="10.6" cy="13.4" r="2.2"/>
            </>}
          </svg>
          <span>{active ? "Done" : "Draw"}</span>
        </button>
      </div>
    </>
  );
}
