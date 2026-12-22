// Each ink shape has a matching centreline. The same path guides the
// fountain pen and opens the mask, so its tip stays on the wet edge.
type Stroke = { path: string; shape?: string; width?: number };

// Italic lettering drawn upright, then slanted about its baseline.
function letter(x: number, ...strokes: Stroke[]) {
  return { transform: `matrix(1 0 -.48 1 ${x + 92} 0)`, strokes };
}

function u(x: number) {
  return letter(x,
    {
      path: "M0 111 C-1 156 -8 221 12 220 C38 220 68 142 73 109",
      shape: "M-9 112 Q0 104 10 108 C6 155 -2 217 13 217 C36 216 66 140 71 109 L76 109 C71 145 42 223 10 223 C-20 223 -9 150 -9 112Z",
    },
    {
      path: "M74 110 C70 165 59 248 95 210 Q109 195 116 146",
      shape: "M65 111 Q74 103 84 107 C78 153 68 242 94 208 Q107 193 114 145 L118 147 Q111 197 97 212 C51 260 59 164 65 111Z",
    },
  );
}

const letters: { transform?: string; strokes: Stroke[] }[] = [
  // O
  letter(0,
    {
      path: "M109 29 C80 -9 6 49 10 153 C14 285 160 230 148 76 C143 5 62 -6 62 63 C62 114 154 104 190 69",
      shape: "M108 30 C78 -3 15 61 21 159 C27 277 155 226 145 76 C140 7 65 -1 65 62 C65 111 152 101 189 67 L192 71 C151 111 58 116 58 63 C58 -11 146 2 151 75 C165 233 4 294 0 154 C-4 50 78 -16 111 28 Q113 32 108 30Z",
    },
  ),
  // l
  letter(170, {
    path: "M20 69 C53 33 44 3 22 12 C-5 12 -18 220 8 220 Q33 220 59 117",
    shape: "M18 68 C49 34 44 6 23 15 C5 16 -5 217 10 217 Q31 217 57 115 L61 118 Q35 223 6 223 C-34 223 -9 10 22 9 C47 -1 58 34 21 71Z",
  }),
  u(229),
  // w
  letter(345,
    {
      path: "M0 109 C-2 159 -10 221 13 220 Q40 220 65 118",
      shape: "M-9 111 Q-4 105 10 106 C6 158 0 217 15 217 Q40 214 63 117 L67 119 Q41 225 10 223 C-21 221 -11 159 -9 111Z",
    },
    {
      path: "M65 117 C60 159 54 222 78 219 C113 216 143 105 122 106 C103 107 111 181 157 132",
      shape: "M56 119 Q64 111 75 114 C69 158 65 218 80 216 C110 212 139 107 122 109 C111 110 115 176 156 130 L159 134 C107 192 94 105 122 103 C148 101 116 218 78 222 C42 226 52 156 56 119Z",
    },
  ),
  // a
  letter(487,
    {
      path: "M77 131 C72 82 4 110 6 190 C7 265 75 185 77 111",
      shape: "M75 132 C69 84 13 119 16 194 C18 253 71 181 75 111 L80 110 C77 194 -4 272 -4 188 C-4 108 73 77 80 130Z",
    },
    {
      path: "M78 109 C74 168 61 255 105 204 Q128 173 144 118",
      shape: "M69 110 Q75 103 88 106 C83 174 70 241 103 202 Q126 173 142 117 L146 119 Q130 175 107 206 C52 271 64 169 69 110Z",
    },
  ),
  // s
  letter(608, {
    path: "M21 128 C36 100 20 97 21 118 C22 144 55 159 44 196 C32 236 -18 222 -9 190 C-3 173 13 221 48 198 Q63 188 71 157",
    shape: "M19 127 C33 100 22 102 25 118 C31 145 66 159 53 194 C38 237 -23 228 -11 189 C-4 166 14 217 47 196 Q61 186 69 156 L73 158 Q65 190 49 200 C11 225 -3 180 -7 191 C-14 219 28 231 35 194 C42 160 18 145 18 118 C18 96 42 96 23 130Z",
  }),
  // e
  letter(674, {
    path: "M8 176 C72 164 81 101 47 107 C3 115 -18 230 34 220 Q68 214 82 113",
    shape: "M8 173 C63 162 77 103 47 110 C18 117 -5 224 35 217 Q66 210 80 113 L84 112 Q71 216 35 223 C-35 236 0 111 47 104 C89 98 78 167 8 179Z",
  }),
  u(756),
  // n
  letter(872,
    {
      path: "M0 110 Q0 153 -8 218 C5 155 42 81 62 115 C76 140 42 238 82 216",
      shape: "M-9 113 Q-3 104 10 106 Q9 135 1 186 C19 127 46 85 69 110 C91 134 53 230 82 214 Q86 215 83 218 C28 248 68 137 54 117 C42 99 14 157 0 218 Q-6 225 -17 221 Q-9 149 -9 113Z",
    },
  ),
  { strokes: [
    {
      path: "M964 205 L964 217",
      shape: "M954 213 C954 197 976 193 975 208 C974 224 953 228 954 213Z",
    },
    { path: "M980 180 C1007 154 1015 222 932 242 C783 273 330 228 154 285 C67 311 279 270 443 281 C622 293 822 311 978 273", width: 3.3 },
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
