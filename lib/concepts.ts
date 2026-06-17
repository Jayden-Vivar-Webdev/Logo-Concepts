export type Concept = {
  id: string;
  number: string;
  title: string;
  category: "Primary Lockup" | "Horizontal Lockup" | "Icon Mark";
  description: string;
  image: string;
  notes: string[];
};

export const concepts: Concept[] = [
  {
    id: "circle-emblem",
    number: "01",
    title: "Circular Emblem",
    category: "Primary Lockup",
    description:
      "A balanced two tone medallion pairing brushed silver and warm gold. The enclosing ring conveys reliability and a complete, connected network.",
    image: "/concepts/circle-emblem.png",
    notes: [
      "Two-tone silver & gold",
      "Strong centered balance",
      "Premium, established feel",
    ],
  },
  {
    id: "diamond-stacked",
    number: "02",
    title: "Gold Diamond Crest",
    category: "Primary Lockup",
    description:
      "A precise gold linework crest framed within a diamond. The fine outlines read as refined engineering and architectural precision.",
    image: "/concepts/diamond-stacked.png",
    notes: [
      "All-gold linework",
      "Crest-style authority",
      "Architectural precision",
    ],
  },
  {
    id: "hexagon-stacked",
    number: "03",
    title: "Hexagon Tower",
    category: "Primary Lockup",
    description:
      "A solid gold skyline contained in a hexagon an industrial, structural shape that signals strength, stability and modern build quality.",
    image: "/concepts/hexagon-stacked.png",
    notes: [
      "Bold gold fill",
      "Industrial hexagon frame",
      "High legibility at small sizes",
    ],
  },
  {
    id: "diamond-horizontal",
    number: "04",
    title: "Diamond — Horizontal",
    category: "Horizontal Lockup",
    description:
      "The silver and gold diamond mark set beside the wordmark. Ideal for website headers, email signatures and letterhead where width is available.",
    image: "/concepts/diamond-horizontal.png",
    notes: [
      "Wide-format friendly",
      "Two-tone metallic",
      "Great for headers & signatures",
    ],
  },
  {
    id: "skyline-horizontal",
    number: "05",
    title: "Skyline Arc — Horizontal",
    category: "Horizontal Lockup",
    description:
      "A dynamic rising skyline lifted on a gold arc, suggesting growth and forward momentum. The most energetic and approachable of the set.",
    image: "/concepts/skyline-horizontal.png",
    notes: [
      "Sense of growth & motion",
      "Warm all-gold palette",
      "Modern and approachable",
    ],
  },
  {
    id: "icon-options",
    number: "06",
    title: "Icon Mark Studies",
    category: "Icon Mark",
    description:
      "Six standalone icon explorations for app icons, favicons and social avatars shown so you can compare framing devices side by side.",
    image: "/concepts/icon-options.png",
    notes: [
      "Six framing variations",
      "App icon & favicon ready",
      "Compare marks at a glance",
    ],
  },
];
