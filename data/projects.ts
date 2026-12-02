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
    title: "Veebeez - Beauty Commerce System",
    client: "Veebeez",
    eyebrow: "CASE STUDY",
    subtitle:
      "A connected storefront and operations system for a luxury beauty commerce brand.",
    heroImage: "/images/veebeez-storefront.png",
    url: "",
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
        body: "The customer experience uses warm neutrals, oversized editorial type, and product-led browsing to make a large catalogue feel considered rather than crowded.",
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
      "Challenge: Generic admin tools felt sterile and forced the team to context-switch between product, order, and inventory tasks.",
      "Solution: Create a brand-led system with shared patterns, predictable navigation, and operational pages that surface decisions instead of raw data.",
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
];

export const getProject = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);
