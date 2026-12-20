import { links } from "./links";
export { links };
export { buy } from "./plans";
export { enterprise } from "./enterprise";
export { footer } from "./footer";

export const seo = {
  name: "ZenGrid",
  title: "ZenGrid — Virtualized TypeScript data grid",
  description: "Sort, edit and scroll through 100,000 sample rows with ZenGrid, an open-source TypeScript data grid for the web.",
  ogImage: "/og.svg",
  twitterHandle: "@zengrid",
  locale: "en_US",
};

export const nav = [
  { label: "Examples", href: links.features },
  { label: "Documentation", href: links.docs },
  { label: "Pricing", href: links.pricing },
  { label: "Enterprise", href: links.enterprise },
];
