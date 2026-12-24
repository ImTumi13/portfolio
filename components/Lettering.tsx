// Each ink shape has a matching centreline. The same path guides the
// fountain pen and opens the mask, so its tip stays on the wet edge.
type Stroke = { path: string; shape?: string; width?: number };

// Italic lettering drawn upright, then slanted about its baseline.
function letter(x: number, ...strokes: Stroke[]) {
  return { transform: `matrix(.95 0 -.23 1 ${x + 44} 0)`, strokes };
}

function u(x: number) {
  return letter(x,
    {
      path: "M0 111 C-1 156 -8 221 12 220 C38 220 68 142 73 109",
      shape: "M-9 112 Q0 104 10 108 C6 155 -2 217 13 217 C36 216 66 140 71 109 L76 109 C71 145 42 223 10 223 C-20 223 -9 150 -9 112Z",
    },
    {
      path: "M74 110 C70 165 59 248 95 210 Q111 191 123 144",
      shape: "M65 111 Q74 103 84 107 C78 153 68 242 94 208 Q109 189 121 143 L125 145 Q113 193 97 212 C51 260 59 164 65 111Z",
    },
  );
}

const letters: { transform?: string; strokes: Stroke[] }[] = [
  // O
  letter(0,
    {
      path: "M109 29 C80 -9 6 49 10 153 C14 285 160 230 148 76 C143 5 62 -6 62 63 C62 114 158 108 202 69",
      shape: "M108 30 C78 -3 15 61 21 159 C27 277 155 226 145 76 C140 7 65 -1 65 62 C65 111 156 104 200 67 L203 71 C158 113 58 116 58 63 C58 -11 146 2 151 75 C165 233 4 294 0 154 C-4 50 78 -16 111 28 Q113 32 108 30Z",
    },
  ),
  // l
  letter(173, {
    path: "M20 69 C53 33 44 3 22 12 C-5 12 -18 220 8 220 Q33 220 59 117",
    shape: "M18 68 C49 34 44 6 23 15 C5 16 -5 217 10 217 Q31 217 57 115 L61 118 Q35 223 6 223 C-34 223 -9 10 22 9 C47 -1 58 34 21 71Z",
  }),
  u(233),
  // w
  letter(351,
    {
      path: "M0 109 Q6 167 22 218 Q45 180 64 118",
      shape: "M-9 111 Q-4 105 10 106 Q15 156 28 201 Q47 167 62 117 L67 119 Q52 174 24 220 Q20 224 13 222 Q-3 169 -9 111Z",
    },
    {
      path: "M64 117 Q68 161 85 218 C112 194 148 97 121 106 C104 112 111 181 163 128",
      shape: "M55 119 Q64 111 73 114 Q79 164 91 205 C115 172 139 101 122 109 C111 114 115 176 161 126 L165 130 C107 192 94 111 120 103 C151 93 122 181 88 219 Q84 224 77 222 Q61 169 55 119Z",
    },
  ),
  // a
  letter(493,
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
  letter(611, {
    path: "M21 128 C36 100 20 97 21 118 C22 144 55 159 44 196 C32 236 -18 222 -9 190 C-3 173 13 221 48 198 Q63 188 78 151",
    shape: "M19 127 C33 100 22 102 25 118 C31 145 66 159 53 194 C38 237 -23 228 -11 189 C-4 166 14 217 47 196 Q61 186 76 150 L80 152 Q65 190 49 200 C11 225 -3 180 -7 191 C-14 219 28 231 35 194 C42 160 18 145 18 118 C18 96 42 96 23 130Z",
  }),
  // e
  letter(681, {
    path: "M8 176 C72 164 81 101 47 107 C3 115 -18 230 34 220 Q68 214 82 113",
    shape: "M8 173 C63 162 77 103 47 110 C18 117 -5 224 35 217 Q66 210 80 113 L84 112 Q71 216 35 223 C-35 236 0 111 47 104 C89 98 78 167 8 179Z",
  }),
  u(764),
  // n
  letter(878,
    {
      path: "M0 110 Q0 153 -8 218 C5 155 42 81 62 115 C76 140 42 236 79 216",
      shape: "M-9 113 Q-3 104 10 106 Q9 135 1 186 C19 127 46 85 69 110 C91 134 53 228 79 214 Q83 215 80 218 C28 246 68 137 54 117 C42 99 14 157 0 218 Q-6 225 -17 221 Q-9 149 -9 113Z",
    },
  ),
  { strokes: [
    {
      path: "M970 203 L970 215",
      shape: "M960 211 C960 195 982 191 981 206 C980 222 959 226 960 211Z",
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
                {shape ? <path d={shape} stroke="currentColor" strokeWidth={2} strokeLinejoin="round" /> : <path d={path} stroke="currentColor" strokeLinecap="round" strokeWidth={width} fill="none" />}
              </g>
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
