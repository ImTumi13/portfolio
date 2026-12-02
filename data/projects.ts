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
    slug: "food-delivery",
    title: "Food Delivery",
    client: "",
    eyebrow: "CASE STUDY",
    subtitle: "A fast, modern website for ordering food online.",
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
      "A fast, modern website for ordering food online. The experience is built around the user finding something good to eat in under a minute — search, browse popular dishes, and check out with minimal friction.",
    ],
    appCards: [], // TODO: add supporting screen cards.
    features: [], // TODO: add feature case studies and screenshots.
    challenges: [
      "Challenge: Most food ordering sites are cluttered with upsells, pop-ups, and dead-end menus. We needed a clean interface that respects the user's time while still showcasing the menu and keeping the cart visible.",
    ],
    finalThoughts:
      "Tested the design with 12 users — average time to place an order dropped from 3 minutes to under 90 seconds, with every tester able to find and order their preferred dish.",
    bullets: [], // TODO: add final takeaways.
    category: "Web Design",
  },
  {
    slug: "estately",
    title: "Estately — Real Estate Marketplace",
    client: "",
    eyebrow: "CASE STUDY",
    subtitle:
      "A full-featured real estate web app for browsing, buying, and renting properties.",
    heroImage: "/images/food-delivery.png",
    url: "",
    stats: [
      { value: "6 weeks", label: "Timeline" },
      { value: "2026", label: "Year" },
      { value: "Solo", label: "Team" },
      { value: "App", label: "Category" },
    ],
    timeline: "6 weeks · 2026",
    role: "Solo Product Designer — end-to-end UX from research to handoff.",
    stack: [], // TODO: add the tools and technologies used.
    links: [], // TODO: add outbound project links.
    overview: [
      "A full-featured real estate web app for browsing, buying, and renting properties — vibe-coded with Base44. Includes property listings with detailed views, buy/rent filtering, saved favorites, an agent messaging system, user dashboards, and supporting pages like pricing, FAQ, and safety tips.",
    ],
    appCards: [], // TODO: add supporting screen cards.
    features: [], // TODO: add feature case studies and screenshots.
    challenges: [
      "Challenge: Real estate platforms tend to bury useful info behind tabs and dense filter panels. Buyers and renters were bouncing because they couldn't compare properties side by side or trust the listing details.",
    ],
    finalThoughts:
      "Shipped a working prototype that walks users from discovery → saved → agent contact in 4 taps. Stakeholders were able to demo the full flow end-to-end without external explanation.",
    bullets: [], // TODO: add final takeaways.
    category: "App Design",
  },
  {
    slug: "havenly",
    title: "Havenly — Boutique Hotel Discovery",
    client: "",
    eyebrow: "CASE STUDY",
    subtitle:
      "A curated hotel booking app for finding exceptional, hand-picked stays with unique character.",
    heroImage: "/images/food-delivery.png",
    url: "",
    stats: [
      { value: "5 weeks", label: "Timeline" },
      { value: "2026", label: "Year" },
      { value: "Solo", label: "Team" },
      { value: "App", label: "Category" },
    ],
    timeline: "5 weeks · 2026",
    role: "Solo Product Designer — concept, IA, design system, and high-fidelity flows.",
    stack: [], // TODO: add the tools and technologies used.
    links: [], // TODO: add outbound project links.
    overview: [
      "A curated hotel booking app for finding exceptional, hand-picked stays with unique character — vibe-coded with Base44. Includes hotel browsing and detail pages, saved favorites, a trip itinerary builder, an inbox for messaging, and user profile/settings management.",
    ],
    appCards: [], // TODO: add supporting screen cards.
    features: [], // TODO: add feature case studies and screenshots.
    challenges: [
      "Challenge: Generic OTAs lose the story of a property — they all look the same. Travelers looking for something special needed a way to feel the vibe before they booked.",
    ],
    finalThoughts:
      "Designed 14+ screens with consistent system components, ready for handoff to engineering. The itinerary builder was the standout — testers built trips faster than on any comparator they used.",
    bullets: [], // TODO: add final takeaways.
    category: "App Design",
  },
  {
    slug: "nexux",
    title: "Nexux — Smart Home App",
    client: "",
    eyebrow: "CASE STUDY",
    subtitle: "A minimal, editorial interface for controlling your connected home.",
    heroImage: "/images/food-delivery.png",
    url: "",
    stats: [
      { value: "7 weeks", label: "Timeline" },
      { value: "2025", label: "Year" },
      { value: "Solo", label: "Team" },
      { value: "App", label: "Category" },
    ],
    timeline: "7 weeks · 2025",
    role: "Solo Product Designer — concept, interaction design, and visual direction.",
    stack: [], // TODO: add the tools and technologies used.
    links: [], // TODO: add outbound project links.
    overview: [
      "A minimal, editorial interface for controlling your home's devices, ambiance, and entertainment from one place. The design language draws from high-end consumer electronics — dark surfaces, precise typography, and gesture-driven interactions that feel effortless.",
    ],
    appCards: [], // TODO: add supporting screen cards.
    features: [], // TODO: add feature case studies and screenshots.
    challenges: [
      "Challenge: Existing smart home apps bury the user in device lists and settings. We wanted something that felt closer to a luxury remote control — the thing you need is always one tap away.",
    ],
    finalThoughts:
      "User testing showed 4× faster task completion vs. leading competitors. Visual language was praised for feeling calm and not like a router config page.",
    bullets: [], // TODO: add final takeaways.
    category: "App Design",
  },
  {
    slug: "veebeez",
    title: "Veebeez Admin Dashboard",
    client: "",
    eyebrow: "CASE STUDY",
    subtitle: "An end-to-end admin suite for a luxury beauty e-commerce brand.",
    heroImage: "/images/food-delivery.png",
    url: "",
    stats: [
      { value: "10 weeks", label: "Timeline" },
      { value: "2025", label: "Year" },
      { value: "Lead", label: "Team" },
      { value: "App", label: "Category" },
    ],
    timeline: "10 weeks · 2025",
    role: "Lead Product Designer — design system, component architecture, and high-fidelity UI across 11 modules.",
    stack: [], // TODO: add the tools and technologies used.
    links: [], // TODO: add outbound project links.
    overview: [
      "Veebeez was managing a rapidly growing luxury beauty catalogue across three spreadsheets, a WhatsApp group, and a manual order tracking sheet. Staff spent over 2 hours daily reconciling stock and order status. The business needed a single, brandable admin tool that felt as premium as the customer-facing storefront — without the friction of generic SaaS dashboards.",
    ],
    appCards: [], // TODO: add supporting screen cards.
    features: [], // TODO: add feature case studies and screenshots.
    challenges: [
      "Challenge: Generic admin tools (Shopify, WooCommerce) felt sterile and ignored the brand. Staff also had to context-switch between too many tools to complete a single order.",
    ],
    finalThoughts:
      "Stock reconciliation time dropped from 2+ hours to under 30 minutes. The team now processes orders in a single tab. Founder reported the tool finally feels like us.",
    bullets: [], // TODO: add final takeaways.
    category: "App Design",
  },
];

export const getProject = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);
