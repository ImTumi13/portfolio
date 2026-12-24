export type Point = { x: number; y: number };

// The nib, the wave and the tool strings share notebook coordinates. Measure
// between sections rather than following the transformed edges of the cards.
export function pagePath(book: HTMLElement, start: Point, page: DOMRect) {
  const box = (selector: string) => book.querySelector(selector)!.getBoundingClientRect();
  const top = (selector: string) => box(selector).top - page.top;
  const w = page.width;
  const narrow = w < 800;
  const chapterLeft = box("#work .chapter").left - page.left;
  const left = narrow ? chapterLeft / 2 : chapterLeft - Math.min(76, w * .065);
  const right = narrow ? w - 16 : w - left;
  const margin = narrow ? right : left;
  const sign = narrow ? -1 : 1;
  const loop = narrow ? 14 : 34;
  const curl = (y: number) => ` Q${margin - 7 * sign},${y - 9} ${margin + loop * .7 * sign},${y + 2}
    c${loop * sign},8 ${loop * sign},-14 0,-4
    q${-loop * .86 * sign},9 ${-loop * .7 * sign},55`;

  const startX = Math.min(right, start.x + w * .07);
  let d = `M${start.x},${start.y} C${startX},${start.y - 20} ${right},${start.y + 20} ${right},${start.y + 100}`;
  const about = top("#about .chapter-label");
  if (!narrow) {
    d += ` C${right},${about + 26} ${margin},${about - 204} ${margin},${about - 58}`;
  }
  d += curl(about) + curl(top("#journey .chapter-label")) + curl(top("#process .chapter-label"));

  const wave = box(".ink-wave");
  const entry = wave.top + wave.height / 2 - page.top;
  const splashTop = entry - top("#work");
  const exit = top("#tools");
  const gallery = box(".gallery");
  const rail = top(".tools") - 44; // Same anchor as the rotating tool strings.
  const inset = Math.min(48, (chapterLeft - left) * .76);
  const turn = Math.min(62, (exit - box(".work-carousel").bottom + page.top) * .48);

  // Bend around the title, then sweep across the gap just above the artwork.
  function sweep(y: number, edge: number, endX = right) {
    return ` V${y - 18}
      C${left},${y + 16} ${left + inset},${y + 9} ${left + inset},${y + 35}
      C${left + inset},${edge - 27} ${left - 2},${edge - 24} ${left},${edge - 8}
      Q${left},${edge} ${chapterLeft},${edge}
      C${w * .36},${edge + 3} ${w * .76},${edge - 3} ${w - chapterLeft},${edge}
      Q${endX},${edge} ${endX},${edge + 21}`;
  }

  if (narrow) {
    d += ` V${entry - 45} C${right},${entry - 4} ${left},${entry - 60} ${left},${entry}`;
  } else {
    d += ` C${left - 13},${entry - 175} ${left + 25},${entry - 95} ${left},${entry}`;
  }
  // Take the nib beyond the full-width carousel so it never covers a card.
  const outside = w + 24;
  d += sweep(top("#work .chapter-label"), gallery.top - page.top - 44, outside);
  d += ` V${exit - turn * 1.6}
    C${outside},${exit + 5} ${w * .82},${exit - turn} ${w / 2},${exit - turn * .8}
    S${left},${exit - turn} ${left},${exit + 8}`;
  d += sweep(top("#tools .chapter-label"), rail);
  const contact = top("#contact .chapter-label");
  if (!narrow) {
    d += ` V${top("#contact") - 70}
      C${right},${contact - 26} ${left},${contact - 218} ${left},${contact - 55}`;
  }
  d += curl(contact);

  const y = box(".sign-off").bottom - page.top + (narrow ? 96 : 65);
  const x = w / 2 + sign * Math.min(245, w * .29);
  d += ` Q${margin},${y - 55} ${margin + sign * w * .09},${y - 27} T${x},${y}`;
  return { d, entry, exit, left, splashTop, chapterLeft };
}
