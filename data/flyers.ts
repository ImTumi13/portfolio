import { existsSync } from "node:fs";
import { join } from "node:path";
import additions from "./flyers-additions.json";

// Publish each group only once all of its original designs are available.
const ready = additions.filter(({ images }) =>
  images.every(({ src }) => existsSync(join(process.cwd(), "public", src)))
);

const variations = [
  ["burgundy", "White on burgundy"],
  ["burgundy-on-white", "Burgundy on white"],
  ["brown", "White on brown"],
  ["brown-on-white", "Brown on white"],
  ["black", "White on black"],
  ["black-on-white", "Black on white"],
];

export const collections = [
  ...ready,
  {
    title: "Cologne Room",
    layout: "feature",
    images: [{
      src: "/images/flyers/cologne-room.webp",
      width: 1536,
      height: 1024,
      alt: "Burgundy and cream flat lay with perfume bottles, a sample set, bags, a cap, a shirt and stationery bearing the CR monogram.",
      caption: "Cologne Room’s fragrance identity across packaging, apparel and stationery.",
    }],
  },
  {
    title: "Wordmark banners",
    layout: "banners",
    images: variations.map(([file, colour]) => ({
      src: `/images/flyers/banner-${file}.webp`,
      width: 2160,
      height: 720,
      alt: `${colour}. A spray nozzle tops the C in Cologne, with Room in script below and faint CR marks in opposite corners.`,
      caption: `${colour} · Cologne Room banner`,
    })),
  },
  {
    title: "Circular logos",
    layout: "logos",
    images: variations.map(([file, colour]) => ({
      src: `/images/flyers/logo-${file}.webp`,
      width: 960,
      height: 960,
      alt: `${colour}. The letters C and R interlock beneath a perfume spray nozzle, above the stacked Cologne Room name inside a circle.`,
      caption: `${colour} · CR monogram`,
    })),
  },
];
