import type { DemoVariant } from "../types";

const cols = (region: string, role: string, status: string) => `  columns: [
    { field: 'name',    header: 'Name',    width: 200 },
    ${role},
    ${region},
    { field: 'revenue', header: 'Revenue', width: 150, align: 'right', renderer: currency },
    { field: 'mrr',     header: 'MRR',     width: 130, align: 'right', renderer: currency },
    ${status},
  ],`;

const plainRole = `{ field: 'role', header: 'Role', width: 180 }`;
const plainStatus = `{ field: 'status', header: 'Status', width: 150, renderer: chips }`;

export const variants: DemoVariant[] = [
  {
    id: 'supply',
    label: 'Supplying the values',
    hint: 'Region’s list is a hand-authored array, not the derived uniques. Open the funnel: "ANZ" is present even though no row has it, so with showCount it reads 0 — the list is decoupled from the data.',
    code: `// In scope (enterprise): Zengrid, mount, rows, setFilter, currency, chips
// An array replaces the derived uniques wholesale — including values that
// aren't in the data. With showCount, "ANZ" shows a count of 0.
const grid = new Zengrid(mount, {
  rowCount: rows.length,
  rowHeight: 40,
${cols(
  `setFilter({
      field: 'region', header: 'Region', width: 160, showCount: true,
      values: ['APAC', 'ANZ', 'EU-North', 'EU-South', 'EU-West', 'LATAM', 'MEA', 'US-East', 'US-West'],
    })`,
  plainRole,
  plainStatus,
)}
});

grid.setData(rows);
`,
    controls: [
      { label: 'Keep APAC + EU-West', action: `grid.filter.set(2, 'in', ['APAC', 'EU-West'])` },
      { label: 'Clear', action: `grid.filter.clear()` },
    ],
  },
  {
    id: 'async',
    label: 'Async values + nothing selected',
    hint: 'Role’s list is fetched from a "server" — the popup shows Loading… for ~0.7s, then the options appear. defaultToNothingSelected starts them all unticked, so the grid shows no rows until you pick one.',
    code: `// A values function that returns nothing and calls success(list) later is an
// async supplier: the popup shows "Loading…" until it resolves. Here setTimeout
// stands in for a fetch. defaultToNothingSelected starts with none ticked.
const ROLES = ['Analyst', 'Data Engineer', 'Designer', 'Eng Manager',
  'Platform Eng', 'Product Lead', 'Researcher', 'Solutions Eng', 'SRE', 'Staff SWE'];

const grid = new Zengrid(mount, {
  rowCount: rows.length,
  rowHeight: 40,
${cols(
  `{ field: 'region', header: 'Region', width: 160 }`,
  `setFilter({
      field: 'role', header: 'Role', width: 200,
      defaultToNothingSelected: true,
      values: (derived, success) => {
        setTimeout(() => success(ROLES), 700); // pretend this is a server call
      },
    })`,
  plainStatus,
)}
});

grid.setData(rows);
`,
    controls: [
      { label: 'Only Analyst + Designer', action: `grid.filter.set(1, 'in', ['Analyst', 'Designer'])` },
      { label: 'Clear', action: `grid.filter.clear()` },
    ],
  },
  {
    id: 'sort-format',
    label: 'Sorting & formatting',
    hint: 'Status is ordered Active → Trial → Churned via comparator and upper-cased via valueFormatter (the filtered value stays "Active"). Region sorts Z→A. Both list counts via showCount.',
    code: `// comparator orders the raw values; valueFormatter sets the labels without
// changing what gets filtered. Status keeps a workflow order; Region reverses.
const STATUS_ORDER = ['Active', 'Trial', 'Churned'];

const grid = new Zengrid(mount, {
  rowCount: rows.length,
  rowHeight: 40,
${cols(
  `setFilter({
      field: 'region', header: 'Region', width: 160, showCount: true,
      comparator: (a, b) => String(b).localeCompare(String(a)), // Z → A
    })`,
  plainRole,
  `setFilter({
      field: 'status', header: 'Status', width: 150, renderer: chips, showCount: true,
      valueFormatter: (v) => v.toUpperCase(),
      comparator: (a, b) => STATUS_ORDER.indexOf(a) - STATUS_ORDER.indexOf(b),
    })`,
)}
});

grid.setData(rows);
`,
    controls: [
      { label: 'Active only', action: `grid.filter.set(5, 'in', ['Active'])` },
      { label: 'US regions', action: `grid.filter.set(2, 'in', ['US-East', 'US-West'])` },
      { label: 'Clear', action: `grid.filter.clear()` },
    ],
  },
];
