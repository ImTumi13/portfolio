export function Arrow({ direction = "up-right" }: { direction?: "down" | "up" | "up-right" | "right" | "left" }) {
  const angle = { down: 90, up: -90, "up-right": -45, right: 0, left: 180 }[direction];
  return (
    <svg className="link-arrow" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ transform: `rotate(${angle}deg)` }}>
      <path d="M4 12H20M13 5L20 12L13 19" />
    </svg>
  );
}

export function Star({ className }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 40 46" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M21 2C19 17 14 21 2 24C16 25 19 30 20 44C23 29 25 25 38 22C25 21 22 15 21 2Z" />
    </svg>
  );
}

export function Scribble() {
  return (
    <svg className="scribble" viewBox="0 0 160 19" preserveAspectRatio="none" aria-hidden="true">
      <path pathLength={1} d="M2 12Q65 -2 158 5Q105 6 54 16Q88 13 121 14" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="none" strokeLinecap="round" />
    </svg>
  );
}
