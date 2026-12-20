import { Zengrid, NumberRenderer } from "@zengrid/core";
import { customers } from "./customers";
import { company, status, usage } from "./renderers";
import { DEMO_ROW_COUNT, zenGridTheme } from "../../config/demo-grid";

export const rowHeight = 46;
const currency = new NumberRenderer({
  style: "currency", currency: "USD", maximumFractionDigits: 0,
});

export function widths(containerWidth: number) {
  const min = [84, 162, 170, 144, 136, 150, 130];
  // At phone sizes, end the first viewport at a column boundary.
  if (containerWidth < 342) return [70, containerWidth - 70, ...min.slice(2)];
  if (containerWidth < 500) {
    const name = Math.floor((containerWidth - 70) / 2);
    return [70, name, containerWidth - name - 70, ...min.slice(3)];
  }
  const spare = Math.max(0, containerWidth - min.reduce((a,b) => a+b));
  const fractions = [0, .24, .22, .16, .14, .14, .10];
  const result = min.map((n,i) => n + Math.floor(spare * fractions[i]));
  result[1] += Math.max(0, containerWidth - result.reduce((a,b) => a+b));
  return result;
}

export function customerGrid(container: HTMLElement, onScroll: () => void) {
  const sizes = widths(container.clientWidth);
  const grid = new Zengrid(container, {
    rowCount: DEMO_ROW_COUNT,
    colCount: sizes.length,
    colWidth: sizes,
    rowHeight,
    headerHeight: 44,
    overscanRows: 5,
    columns: [
      { field: "id", header: "ID", width: sizes[0] },
      { field: "customer", header: "Customer", width: sizes[1],
        sortable: true, editable: true, editor: "text" },
      { field: "company", header: "Company", width: sizes[2], sortable: true, renderer: company },
      { field: "region", header: "Region", width: sizes[3], sortable: true },
      { field: "revenue", header: "Revenue", width: sizes[4],
        align: "right", sortable: true, renderer: currency },
      { field: "usage", header: "Usage (12 mo)", width: sizes[5], renderer: usage },
      { field: "status", header: "Status", width: sizes[6], sortable: true, renderer: status },
    ],
    enableColumnDrag: false,
    enableA11y: true,
    theme: zenGridTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light"),
    onScroll,
  });
  grid.setData(customers(DEMO_ROW_COUNT));
  grid.render();
  return grid;
}
