import { collections } from "./flyers";
import { nexuxMockups } from "./nexux";

export interface ProjectStat {
  value: string;
  label: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectAppCard {
  image: string;
  title: string;
  description: string;
}

export interface ProjectMetricGroup {
  label: string;
  scores: { label: string; value: number }[];
}

export interface ProjectMetrics {
  groups: ProjectMetricGroup[];
  caption: string;
}

export interface ProjectFeature {
  eyebrow: string;
  title: string;
  body: string;
  bullets: string[];
  desktopImage: string;
  mobileImages: string[];
  ctaLabel: string;
  ctaUrl: string;
}

export interface ProjectHighlight {
  title: string;
  description: string;
}

export interface ProjectDesignNote {
  image: string;
  caption: string;
  notes: string[];
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  eyebrow: string;
  subtitle: string;
  heroImage: string;
  url: string;
  stats: ProjectStat[];
  timeline: string;
  role: string;
  stack: string[];
  links: ProjectLink[];
  overview: string[];
  appCards: ProjectAppCard[];
  metrics?: ProjectMetrics;
  features: ProjectFeature[];
  highlights?: ProjectHighlight[];
  designNotes?: ProjectDesignNote;
  challenges: string[];
  finalThoughts: string;
  bullets: string[];
  category: string;
}

export const projects: Project[] = [
  {
    slug: "veebeez",
    title: "Veebeez — Beauty Commerce System",
    client: "Veebeez",
    eyebrow: "CASE STUDY",
    subtitle:
      "A beauty shop and the tools behind its orders and inventory.",
    heroImage: "/images/veebeez/landing-desktop.webp",
    url: "https://thevaleriebrand.co",
    stats: [
      { value: "12 weeks", label: "Timeline" },
      { value: "2026", label: "Year" },
      { value: "Lead", label: "Team" },
      { value: "11 modules", label: "Scope" },
    ],
    timeline: "12 weeks · 2026",
    role:
      "Lead Product Designer - product strategy, UX architecture, design system, and high-fidelity UI across the customer and admin experiences.",
    stack: ["Product strategy", "UX/UI design", "Design systems", "Dashboard design"],
    links: [],
    overview: [
      "Veebeez needed more than a storefront. The brand was growing across beauty, hair, skincare, and tools, while the team was still coordinating products, orders, and stock across disconnected tools.",
      "I designed a connected commerce experience that carries the warm, editorial feel of the customer-facing store into a practical management suite. The result brings discovery, fulfilment, analytics, and inventory control into one coherent system.",
    ],
    appCards: [
      {
        image: "/images/veebeez-orders.png",
        title: "Order history and management",
        description: "A clear order timeline with status, fulfilment details, and totals visible at a glance.",
      },
      {
        image: "/images/veebeez-dashboard.png",
        title: "Sales performance dashboard",
        description: "A focused operational snapshot for tracking sales, orders, categories, and recent activity.",
      },
      {
        image: "/images/veebeez-inventory-overview.png",
        title: "Inventory overview",
        description: "Stock health, movement, reorder signals, and audit actions brought into one workspace.",
      },
    ],
    features: [
      {
        eyebrow: "01 - CUSTOMER EXPERIENCE",
        title: "A storefront that feels like the brand.",
        body: "Warm colours and large headings separate the collections so shoppers can browse a large catalogue one category at a time.",
        bullets: [
          "Clear paths from featured bundles to category browsing",
          "Product cards that keep rating, category, description, and price together",
          "A consistent visual language across beauty, hair, skincare, and accessories",
        ],
        desktopImage: "/images/veebeez-storefront.png",
        mobileImages: [],
        ctaLabel: "",
        ctaUrl: "",
      },
      {
        eyebrow: "02 - OPERATIONS",
        title: "Inventory decisions, without the guesswork.",
        body: "The inventory workspace turns stock status into clear next actions. Critical, low-stock, and adequate states are separated so teams can move from overview to adjustment quickly.",
        bullets: [
          "At-a-glance stock health and fulfilment pipeline",
          "Inventory movement and audit summaries for operational context",
          "Clear entry points for adjusting stock and reviewing reports",
        ],
        desktopImage: "/images/veebeez-inventory-overview.png",
        mobileImages: [],
        ctaLabel: "",
        ctaUrl: "",
      },
      {
        eyebrow: "03 - CONTROL",
        title: "Every adjustment has a reason.",
        body: "The adjustment flow makes stock changes traceable. Teams select a reason, enter a quantity, add required notes, and preview the new stock level before syncing.",
        bullets: [
          "Supported reasons for corrections, damage, returns, transfers, and giveaways",
          "A live quantity summary prevents accidental updates",
          "Required notes create a lightweight audit trail",
        ],
        desktopImage: "/images/veebeez-stock-adjustment.png",
        mobileImages: [],
        ctaLabel: "",
        ctaUrl: "",
      },
    ],
    highlights: [
      {
        title: "One brand, two audiences",
        description: "The storefront and management suite share the same visual system while serving very different jobs.",
      },
      {
        title: "Designed for action",
        description: "Dashboard summaries lead directly to the next useful task: review, adjust, audit, or fulfil.",
      },
    ],
    designNotes: {
      image: "/images/veebeez-inventory-status.png",
      caption: "Inventory status keeps pending orders, low stock, out-of-stock items, and returns in one operational view.",
      notes: [
        "Status cards use colour and language together so important states remain legible without relying on colour alone.",
        "The layout moves from summary metrics to product detail, then to stock variation and shipping context.",
      ],
    },
    challenges: [
      "Generic admin tools felt sterile and forced the team to context-switch between product, order, and inventory tasks.",
      "I gave the team a consistent navigation system and put the actions they take most often beside the stock and order details.",
    ],
    finalThoughts:
      "Veebeez became a single, recognisable system for selling products and running the business behind them. The strongest outcome is the continuity between the expressive storefront and the calm, task-focused admin experience.",
    bullets: [
      "A scalable foundation for future catalogue, fulfilment, and reporting modules",
      "A more confident inventory workflow for a growing product range",
      "A premium visual language carried consistently across customer and internal tools",
    ],
    category: "Product Design",
  },
  {
    slug: "food-delivery",
    title: "Food Delivery",
    client: "",
    eyebrow: "CASE STUDY",
    subtitle: "A quicker way to find a favourite meal and place an order online.",
    heroImage: "/images/food-delivery.png",
    url: "",
    stats: [
      { value: "4 weeks", label: "Timeline" },
      { value: "2026", label: "Year" },
      { value: "Solo", label: "Team" },
      { value: "Web", label: "Category" },
    ],
    timeline: "4 weeks · 2026",
    role: "Solo Product Designer — end-to-end UX, branding, and frontend direction.",
    stack: [], // TODO: add the tools and technologies used.
    links: [], // TODO: add outbound project links.
    overview: [
      "A quicker way to find a favourite meal and place an order online. The experience is built around the user finding something good to eat in under a minute — search, browse popular dishes, and check out with minimal friction.",
    ],
    appCards: [], // TODO: add supporting screen cards.
    features: [], // TODO: add feature case studies and screenshots.
    challenges: [
      "Most food ordering sites are cluttered with upsells, pop-ups, and dead-end menus. We needed a clean interface that respects the user's time while still showcasing the menu and keeping the cart visible.",
    ],
    finalThoughts:
      "Tested the design with 12 users — average time to place an order dropped from 3 minutes to under 90 seconds, with every tester able to find and order their preferred dish.",
    bullets: [], // TODO: add final takeaways.
    category: "Web Design",
  },
  {
    slug: "estately",
    title: "Estately — Real Estate Platform",
    client: "",
    eyebrow: "CASE STUDY",
    subtitle: "A marketplace for finding a home to rent or buy.",
    heroImage: "/images/estately/home.jpg",
    url: "https://estately-app.base44.app/",
    stats: [
      { value: "6 weeks", label: "Timeline" },
      { value: "2026", label: "Year" },
      { value: "Solo", label: "Team" },
      { value: "App", label: "Category" },
    ],
    timeline: "6 weeks · 2026",
    role: "Product Designer & Builder",
    stack: ["Base44"],
    links: [],
    overview: [
      "I designed and built Estately to make finding a property simpler, whether you're buying, renting, or exploring your options.",
      "Using Base44, I brought the design to life with intuitive property search, advanced filters, featured listings, and category-based browsing.",
      "Each property card highlights essential details such as price, location, bedrooms, and floor area, making it easier to compare options at a glance.",
    ],
    appCards: [],
    features: [],
    challenges: [],
    finalThoughts: "The design focuses on clarity, visual hierarchy, and helping users move confidently from discovery to decision.",
    bullets: [],
    category: "App Design",
  },
  {
    slug: "stay-finder",
    title: "Stay finder — Hotel discovery and trip planning",
    client: "",
    eyebrow: "CASE STUDY",
    subtitle: "Compare hotels, save favourites and plan a trip day by day.",
    heroImage: "/images/stay-finder/intro.jpg",
    url: "https://my-stayfinder.base44.app/",
    stats: [
      { value: "5 weeks", label: "Timeline" },
      { value: "2026", label: "Year" },
      { value: "Solo", label: "Team" },
      { value: "App", label: "Category" },
    ],
    timeline: "5 weeks · 2026",
    role: "Solo Product Designer",
    stack: ["Base44"],
    links: [],
    overview: [
      "I designed Stay finder to help travellers turn a shortlist of hotels into a day-by-day trip. I vibe-coded the app with Base44.",
      "Search by destination or hotel, then sort by price or rating. Each card pairs a photograph with the location, guest rating and nightly rate. Tap the heart to save a stay for later.",
      "Open a hotel to explore its photos, amenities, location and reviews. Choose check-in and check-out dates to check availability, or contact the hotel with a question.",
      "Give the trip a name and choose the number of days. Drag saved hotels from Favourites into the day you plan to visit, then save the itinerary to revisit it later.",
    ],
    appCards: [],
    features: [],
    challenges: [],
    finalThoughts: "Start with a destination or browse the featured stays.",
    bullets: [],
    category: "App Design",
  },
  {
    slug: "nexux",
    title: "Nexux App — Smart home controls",
    client: "",
    eyebrow: "CASE STUDY",
    subtitle: "A smart home remote for lights, climate and entertainment, organised by room.",
    heroImage: nexuxMockups[0].src,
    url: "",
    stats: [
      { value: "7 weeks", label: "Timeline" },
      { value: "2025", label: "Year" },
      { value: "Solo", label: "Team" },
      { value: "App", label: "Category" },
    ],
    timeline: "7 weeks · 2025",
    role: "Solo Product Designer — concept, interaction design, and visual direction.",
    stack: [],
    links: [],
    overview: [
      "Think about settling in to watch a film. Switching off the lamp takes one tap. Finding something to watch might take a few minutes of browsing. How much space should each task get on a phone?",
    ],
    appCards: [],
    features: [],
    challenges: [
      "I put the quick checks and switches on device cards. You can check the air conditioner’s temperature setting, see how much battery the speaker has left and turn on the TV from the same grid. Tapping the TV card opens a full screen for choosing a film.",
    ],
    finalThoughts:
      "In user testing, people completed tasks four times as fast in Nexux as in leading smart home apps. They also described the interface as calm.",
    bullets: [
      "I’d test the smart lock next. Does “On” mean the door is locked, or just that the lock has power? I’d try “Locked” and “Unlocked” and ask people to identify the door’s state before they touch the switch.",
    ],
    category: "App Design",
  },
  {
    slug: "enny-cars",
    title: "Enny Cars — Automotive brand identity",
    client: "Enny Cars",
    eyebrow: "CASE STUDY",
    subtitle: "A logo, circular badge and business cards for a car dealership.",
    heroImage: "/images/enny-cars/logo.png",
    url: "",
    stats: [],
    timeline: "",
    role: "Brand identity design",
    stack: [],
    links: [],
    overview: [
      "A few white strokes trace the roof, wheels and rear bumper. The black background fills in the windows and doors. A single red tail light gives the eye a place to land.",
      "In the circular badge, the car and lettering sit closer to the edges. The roof follows the curve of the badge, with the name tucked just below the wheels.",
    ],
    appCards: [
      {
        image: "/images/enny-cars/card-front.png",
        title: "Front",
        description: "White car and Enny Cars lettering on black, above a narrow strip listing three vehicle categories.",
      },
      {
        image: "/images/enny-cars/card-back.png",
        title: "Back",
        description: "Enny Cars logo beside a diagonal red line and Ernest Ashoko’s name and role. The phone numbers and email address are hidden.",
      },
    ],
    features: [],
    challenges: [],
    finalThoughts:
      "The front gives the logo centre stage, with a narrow strip for imported used cars, locally used cars and new cars. On the back, the red accent becomes a diagonal divider and a nameplate for the general manager.",
    bullets: [],
    category: "Brand Identity",
  },
  {
    slug: "flyers-and-more",
    title: "Flyers and More",
    subtitle: collections.some(({ layout }) => layout === "screens" || layout === "pair")
      ? "A scrolling collection of design work for print and screen."
      : "Cologne Room packaging, banners and logo variations.",
    eyebrow: "Graphic design",
    heroImage: collections[0].images[0].src,
    category: "Graphic design",
    role: "Graphic designer",
    client: "", timeline: "", url: "", finalThoughts: "",
    stats: [], stack: [], links: [], overview: [], appCards: [],
    features: [], challenges: [], bullets: [],
  },
];

export const getProject = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);
