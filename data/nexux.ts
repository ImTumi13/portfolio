export type NexuxImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  label: string;
};

export const nexuxMockups: NexuxImage[] = [
  {
    src: "/images/nexux/home-mockup.png",
    width: 2616,
    height: 3504,
    alt: "Phone against orange panels showing the Nexux Home dashboard with the living room lamp selected.",
    label: "Home",
  },
  {
    src: "/images/nexux/devices-mockup.png",
    width: 2226,
    height: 3040,
    alt: "Angled phone showing a living room photo above four device controls in Nexux.",
    label: "My Devices",
  },
];

export const nexuxScreens = [
  {
    id: "welcome",
    name: "Welcome",
    title: "Start with a familiar room.",
    body: "A living room fills the first screen. I used the same room again in My Devices so the first thing you see is also a place you can control.",
    notes: [
      ["The photo stays visible", "A dark layer over the window and sofa keeps the welcome message readable across both light and dark areas."],
      ["Two ways in", "Get Started sits near the thumb. Three marks show how much of the introduction remains, and Skip lets a returning user move past it."],
    ],
    wireAlt: "Welcome wireframe with a full-screen room image, Skip at the top, a centered message and Get Started above three progress marks.",
    alt: "Nexux welcome screen with a lightning bolt and “Welcome to your smarter home” over a dim living room, with Skip and Let’s Get Started.",
  },
  {
    id: "home",
    name: "Home",
    title: "Find the right light.",
    body: "Two lamps can share a model name. Their rooms are easier to tell apart. I placed the room filters above the controls so you can narrow the list before touching a switch.",
    notes: [
      ["Room first", "The dashboard counts all four synced devices. Coral marks the selected room, and the chair icon helps you pick it out as you scroll through the filters."],
      ["A switch beside the name", "The lamp photo helps identify the fixture. Its connection label and power switch sit together, with the Smart TV listed underneath."],
    ],
    wireAlt: "Home wireframe with profile, sync count, room filters, a large lamp image and switch, Smart TV row and Home selected in the bottom bar.",
    alt: "Home dashboard with four devices synced, Living Room selected and a photo of a table lamp below its on switch.",
  },
  {
    id: "devices",
    name: "My Devices",
    title: "Read the room at a glance.",
    body: "The room photo tells you where you are. Below it, I used a two-column grid so you can compare four devices without opening four separate controls.",
    notes: [
      ["Same position, different reading", "Each card puts the switch at the top right and the reading at the bottom. The air conditioner shows 20°C and the speaker shows 40% battery."],
      ["A direct route to the TV", "The TV card shows Off. Its switch handles power, while opening the card brings up the remote for choosing what to watch."],
    ],
    wireAlt: "My Devices wireframe showing a back arrow over a room photo, a two-by-two device grid and the Devices tab selected below.",
    alt: "My Devices shows a living room above an air conditioner at 20°C, a speaker at 40% battery, a TV marked Off and a smart lock marked On.",
  },
  {
    id: "tv",
    name: "TV",
    title: "Choose what to watch.",
    body: "The TV needs more space than a switch. I gave it a separate remote that works whether you already know the title or want to browse.",
    notes: [
      ["Search or browse", "Search and My List sit above the posters. The edges of the next and previous posters stay visible to suggest a sideways swipe."],
      ["Keep power separate", "Netflix, YouTube, Browser and Spotify share a row of shortcuts. Power On has its own button below them, away from browsing gestures."],
    ],
    wireAlt: "TV wireframe with back and menu controls, search, My List, a poster carousel, four app shortcuts and a separate Power On button.",
    alt: "TV remote with a Beauty in Black poster, search and My List above it, four favorite apps and a coral Power On button below.",
  },
];

export function screenImages(screen: typeof nexuxScreens[number]): NexuxImage[] {
  const base = `/images/nexux/${screen.id}`;
  return [
    { src: base + ".svg", width: 390, height: 844, label: "Wireframe", alt: screen.wireAlt },
    { src: base + ".png", width: 1179, height: 2556, label: "Final design", alt: screen.alt },
  ];
}
