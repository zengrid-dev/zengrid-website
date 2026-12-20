import { links } from "./links";
export { links };
export { buy } from "./plans";
export { enterprise } from "./enterprise";
export { footer } from "./footer";

export const seo = {
  name: "ZenGrid",
  title: "ZenGrid | JavaScript and TypeScript Data Grid",
  description: "Try 100,000 rows in the open-source ZenGrid data grid. Edit cells, validate values and load rows on demand with live JavaScript and TypeScript examples.",
  ogImage: "/og.svg",
  twitterHandle: "@zengrid",
  locale: "en_US",
};

export const nav = [
  { label: "Examples", href: links.features },
  { label: "Documentation", href: links.docs },
  { label: "Benchmarks", href: "/benchmarks/" },
  { label: "Pricing", href: links.pricing },
  { label: "Enterprise", href: links.enterprise },
];
