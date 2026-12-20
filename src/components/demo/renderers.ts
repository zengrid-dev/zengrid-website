import type { CellRenderer } from "@zengrid/core";
import { companies } from "./customers";

function renderer(render: CellRenderer["render"]): CellRenderer {
  return { render, update: render, destroy: el => el.replaceChildren() };
}

export const status = renderer((el, { value }) => {
  const label = document.createElement("span");
  label.className = "customer-state " + value;
  label.textContent = value;
  el.replaceChildren(label);
});

const marks = [
  "M12 1A11 11 0 1 1 1 12H7A5 5 0 1 0 12 7ZM1 1H9V9H1Z",
  "M12 0l3 8 8-2-6 6 6 6-8-2-3 8-3-8-8 2 6-6-6-6 8 2z",
  "M1 2h22l-5 6H1zm0 8h16l-5 6H1zm0 8h9l-5 5H1z",
  "M12 0 0 6l12 6 12-6zm-9 9-3 2 12 6 12-6-3-2-9 4.5zm0 5-3 2 12 6 12-6-3-2-9 4.5z",
  "M21 16a11 11 0 1 0-5 5l3 3 5-5zM8 12a4 4 0 1 1 8 0 4 4 0 0 1-8 0",
  "M3 12 12 3A6.36 6.36 0 0 1 21 12L12 21A6.36 6.36 0 0 1 3 12M6 14l4 4 8-8-4-4z",
  "M1 10a11 11 0 0 1 22 0q-10-6-22 0m0 3q12-7 22 0v3q-10-6-22 0zm2 5q9-5 18 0a11 11 0 0 1-18 0",
  "M0 12a7 7 0 1 1 14 0 7 7 0 1 1-14 0m10 0a7 7 0 1 1 14 0 7 7 0 1 1-14 0",
  "M12 1 1 22h22zM12 10l4 8H8z",
  "M12 1a11 11 0 1 0 0 22A11 11 0 0 0 12 1m0 4 6 10H6z",
  "M0 3h14l9 9-9 9H0l9-9z",
  "M0 3h10l4 8 4-8h6L13 23z",
];

export const company = renderer((el, {value}) => {
  const ns = "http://www.w3.org/2000/svg";
  const icon = document.createElementNS(ns, "svg");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(ns, "path");
  path.setAttribute("fill-rule", "evenodd");
  path.setAttribute("d", marks[companies.indexOf(value)]);
  icon.append(path);
  el.replaceChildren(icon, value);
});

// Generate twelve monthly usage readings on demand from the customer seed.
export const usage = renderer((el, { value }) => {
  let seed = value * 751;
  const readings = Array.from({ length: 12 }, (_, i) => {
    seed = seed * 16807 % 2147483647;
    return 12 + seed % 24 + (value % 3 === 0 ? 11-i : i) * 2;
  });
  const ns = "http://www.w3.org/2000/svg";
  const chart = document.createElementNS(ns, "svg");
  chart.setAttribute("viewBox", "0 0 112 26");
  chart.setAttribute("aria-label", "Monthly usage: " + readings.join(", "));
  chart.setAttribute("role", "img");
  const path = document.createElementNS(ns, "path");
  const line = readings.map((n,i) => (i ? "L" : "M") + (1 + 10*i) + " " + (32 - n/2)).join(" ");
  path.setAttribute("d", line);
  path.setAttribute("stroke", "currentColor");
  path.setAttribute("stroke-width", "1.65");
  path.setAttribute("stroke-linejoin", "round");
  path.setAttribute("fill", "none");
  chart.append(path);
  el.replaceChildren(chart);
});
