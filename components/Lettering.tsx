// Each ink shape has a matching centreline. The same path guides the
// fountain pen and opens the mask, so its tip stays on the wet edge.
type Stroke = { path: string; shape?: string; width?: number };

function loop(x: number, y: number, angle: number, tail: string) {
  return {
    transform: `translate(${x} ${y}) rotate(${angle})`,
    strokes: [
      {
        path: "M80 7 C54 1 11 62 12 96 C12 155 107 70 99 13 C96 -17 69 11 102 29 C118 38 135 20 141 15",
        shape: "M81 8 C55 10 19 77 22 102 C27 144 104 61 96 14 C93 -6 84 18 105 27 C119 33 131 19 141 14 Q144 14 142 17 C132 26 117 40 98 33 C66 22 80 -12 95 2 C121 28 63 132 19 119 C-26 107 30 0 76 3 Q83 3 81 8Z",
      },
      { path: tail, width: 4.2 },
    ] satisfies Stroke[],
  };
}

const letters: { transform?: string; strokes: Stroke[] }[] = [
  { strokes: [
    { path: "M14 195 C54 186 107 101 138 109", width: 4 },
    {
      path: "M143 106 C116 153 66 270 26 310 C-1 336 45 232 99 196",
      shape: "M132 109 Q144 96 153 103 C123 163 68 282 28 311 C-11 341 47 222 99 193 L100 198 C55 225 4 338 30 301 C58 260 101 155 132 109Z",
    },
    {
      path: "M95 199 C137 123 196 78 198 124 C202 177 122 243 119 207 C117 186 178 215 232 151",
      shape: "M92 200 C137 117 198 68 207 116 C218 179 119 246 116 206 C114 183 177 213 232 148 L233 153 C178 218 120 189 121 207 C125 232 192 157 188 118 C184 88 129 143 97 201Z",
    },
  ] },
  loop(207, 100, 1, "M140 16 Q148 11 155 10"),
  { strokes: [
    {
      path: "M361 110 C366 116 333 185 321 219 C349 165 406 83 419 111 C423 122 413 138 398 147",
      shape: "M357 108 Q369 101 371 111 C371 124 346 168 336 193 C359 149 405 79 425 105 C436 122 412 147 398 149 Q394 149 398 143 C408 132 415 117 411 111 C401 99 346 175 325 218 Q319 226 312 217 C318 195 356 121 357 108Z",
    },
  ] },
  { strokes: [
    {
      path: "M508 55 Q423 202 432 215 C441 236 502 167 524 142",
      shape: "M498 54 Q505 47 518 51 C465 147 426 212 442 216 C453 219 503 163 524 139 L525 145 C504 170 453 235 429 221 C404 208 458 128 498 54Z",
    },
    { path: "M437 104 Q474 99 518 104", width: 5 },
  ] },
  { strokes: [
    {
      path: "M525 130 C606 88 662 -12 606 12 C548 38 505 281 454 311 C412 337 457 243 506 204",
      shape: "M526 126 C606 85 660 -10 607 15 C557 44 518 287 454 314 C410 332 449 246 505 201 L507 206 C458 245 416 331 453 307 C493 280 537 24 607 9 C670 -6 607 95 525 131Z",
    },
    {
      path: "M493 152 C513 147 561 147 581 151", width: 4.8,
    },
  ] },
  loop(567, 100, -1, "M140 15 L155 4"),
  { strokes: [
    {
      path: "M699 156 C825 56 827 -35 766 33 C736 67 649 256 707 215 Q730 198 772 148",
      shape: "M696 154 C820 56 826 -33 770 35 C739 78 666 249 707 212 Q742 181 771 146 L773 150 Q747 181 710 217 C636 271 726 65 761 31 C830 -40 831 56 698 159Z",
    },
  ] },
  { strokes: [
    {
      path: "M797 108 Q716 263 786 207 Q805 190 833 153",
      shape: "M786 110 Q793 99 806 106 C791 136 732 247 785 205 Q808 185 833 150 L835 155 Q810 189 788 209 C710 267 761 153 786 110Z",
    },
    {
      path: "M821 62 L810 78",
      shape: "M829 59 Q825 74 808 81 Q805 81 805 78 Q809 59 820 56 Q831 52 829 59Z",
    },
  ] },
  loop(810, 99, 2, "M139 16 Q150 8 157 1"),
  { strokes: [
    { path: "M967 106 C1020 67 1001 201 924 231 C808 284 330 233 154 285 C67 311 279 270 443 281 C622 293 822 311 932 273", width: 3.3 },
  ] },
];

export default function Lettering() {
  return (
    <svg className="lettering" viewBox="0 0 1000 332" aria-hidden="true" fill="currentColor">
      {letters.map(({ transform, strokes }, i) => (
        <g key={i} transform={transform}>
          {strokes.map(({ shape, path, width }, j) => (
            <g key={j}>
              <mask id={`stroke-${i}-${j}`} maskUnits="userSpaceOnUse" x="-100" y="-100" width="1200" height="600">
                <path data-stroke="" stroke="white" fill="none" strokeWidth={32} strokeLinecap="round" strokeLinejoin="round" d={path} />
              </mask>
              <g mask={`url(#stroke-${i}-${j})`}>
                {shape ? <path d={shape}/> : <path d={path} stroke="currentColor" strokeLinecap="round" strokeWidth={width} fill="none" />}
              </g>
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
