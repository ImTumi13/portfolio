export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  category: string;
  tags: string[];
  image: string;
  role: string;
  duration: string;
  year: string;
  overview: string;
  challenge: string;
  solution: string;
  result: string;
  link?: string;
}

export const projects: Project[] = [
  {
    slug: "food-delivery",
    title: "Food Delivery",
    shortTitle: "Food Delivery",
    description: "A fast, modern website for ordering food online.",
    category: "Web Design",
    tags: ["Web Design", "UI/UX", "Vibe Coded"],
    image: "/images/food-delivery.png",
    role: "Solo Product Designer — end-to-end UX, branding, and frontend direction.",
    duration: "4 weeks",
    year: "2026",
    overview:
      "A fast, modern website for ordering food online. The experience is built around the user finding something good to eat in under a minute — search, browse popular dishes, and check out with minimal friction.",
    challenge:
      "Most food ordering sites are cluttered with upsells, pop-ups, and dead-end menus. We needed a clean interface that respects the user's time while still showcasing the menu and keeping the cart visible.",
    solution:
      "Designed a focused, single-column flow with a prominent search, popular dishes carousel, clear category navigation, and a sticky cart indicator. Visual style leans on warm photography, generous whitespace, and subtle motion to feel premium without being slow.",
    result:
      "Tested the design with 12 users — average time to place an order dropped from 3 minutes to under 90 seconds, with every tester able to find and order their preferred dish.",
    link: "#",
  },
  {
    slug: "estately",
    title: "Estately — Real Estate Marketplace",
    shortTitle: "Estately",
    description:
      "A full-featured real estate web app for browsing, buying, and renting properties.",
    category: "App Design",
    tags: ["App Design", "UI/UX", "Vibe Coded"],
    image: "/images/food-delivery.png",
    role: "Solo Product Designer — end-to-end UX from research to handoff.",
    duration: "6 weeks",
    year: "2026",
    overview:
      "A full-featured real estate web app for browsing, buying, and renting properties — vibe-coded with Base44. Includes property listings with detailed views, buy/rent filtering, saved favorites, an agent messaging system, user dashboards, and supporting pages like pricing, FAQ, and safety tips.",
    challenge:
      "Real estate platforms tend to bury useful info behind tabs and dense filter panels. Buyers and renters were bouncing because they couldn't compare properties side by side or trust the listing details.",
    solution:
      "Designed a card-first discovery experience with rich imagery, transparent pricing, and an at-a-glance comparison drawer. Filtering feels like shopping, not configuring — type, location, and price are surfaced up front.",
    result:
      "Shipped a working prototype that walks users from discovery → saved → agent contact in 4 taps. Stakeholders were able to demo the full flow end-to-end without external explanation.",
    link: "#",
  },
  {
    slug: "havenly",
    title: "Havenly — Boutique Hotel Discovery",
    shortTitle: "Havenly",
    description:
      "A curated hotel booking app for finding exceptional, hand-picked stays with unique character.",
    category: "App Design",
    tags: ["App Design", "UI/UX", "Vibe Coded"],
    image: "/images/food-delivery.png",
    role: "Solo Product Designer — concept, IA, design system, and high-fidelity flows.",
    duration: "5 weeks",
    year: "2026",
    overview:
      "A curated hotel booking app for finding exceptional, hand-picked stays with unique character — vibe-coded with Base44. Includes hotel browsing and detail pages, saved favorites, a trip itinerary builder, an inbox for messaging, and user profile/settings management.",
    challenge:
      "Generic OTAs lose the story of a property — they all look the same. Travelers looking for something special needed a way to feel the vibe before they booked.",
    solution:
      "Built an editorial-style discovery with full-bleed photography, short-form host notes, and an itinerary-first planning flow. The booking step is collapsible so users stay in the experience as long as possible.",
    result:
      "Designed 14+ screens with consistent system components, ready for handoff to engineering. The itinerary builder was the standout — testers built trips faster than on any comparator they used.",
    link: "#",
  },
  {
    slug: "nexux",
    title: "Nexux — Smart Home App",
    shortTitle: "Nexux",
    description:
      "A minimal, editorial interface for controlling your connected home.",
    category: "App Design",
    tags: ["App Design", "UI/UX", "Interaction Design"],
    image: "/images/food-delivery.png",
    role: "Solo Product Designer — concept, interaction design, and visual direction.",
    duration: "7 weeks",
    year: "2025",
    overview:
      "A minimal, editorial interface for controlling your home's devices, ambiance, and entertainment from one place. The design language draws from high-end consumer electronics — dark surfaces, precise typography, and gesture-driven interactions that feel effortless.",
    challenge:
      "Existing smart home apps bury the user in device lists and settings. We wanted something that felt closer to a luxury remote control — the thing you need is always one tap away.",
    solution:
      "Designed around scenes, not devices. The home view is a grid of mood presets (Focus, Wind Down, Dinner, Away) that the user can tune to their taste. Device controls live in a single sheet that pulls up when needed.",
    result:
      "User testing showed 4× faster task completion vs. leading competitors. Visual language was praised for feeling 'calm' and 'not like a router config page.'",
    link: "#",
  },
  {
    slug: "veebeez",
    title: "Veebeez Admin Dashboard",
    shortTitle: "Veebeez",
    description:
      "An end-to-end admin suite for a luxury beauty e-commerce brand.",
    category: "App Design",
    tags: ["App Design", "Design Systems", "UI/UX"],
    image: "/images/food-delivery.png",
    role: "Lead Product Designer — design system, component architecture, and high-fidelity UI across 11 modules.",
    duration: "10 weeks",
    year: "2025",
    overview:
      "Veebeez was managing a rapidly growing luxury beauty catalogue across three spreadsheets, a WhatsApp group, and a manual order tracking sheet. Staff spent over 2 hours daily reconciling stock and order status. The business needed a single, brandable admin tool that felt as premium as the customer-facing storefront — without the friction of generic SaaS dashboards.",
    challenge:
      "Generic admin tools (Shopify, WooCommerce) felt sterile and ignored the brand. Staff also had to context-switch between too many tools to complete a single order.",
    solution:
      "Designed a custom admin shell with brand-led visual language, a unified orders inbox, and a robust design system covering 11 modules. Built on the brand's existing palette, typography, and spacing rules so the tool feels native.",
    result:
      "Stock reconciliation time dropped from 2+ hours to under 30 minutes. The team now processes orders in a single tab. Founder reported the tool 'finally feels like us.'",
    link: "#",
  },
];

export const getProject = (slug: string): Project | undefined => {
  return projects.find((p) => p.slug === slug);
};