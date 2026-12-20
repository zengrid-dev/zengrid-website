export const cols = (region: string, role: string, status: string) => `  columns: [
    { field: 'name',    header: 'Name',    width: 200 },
    ${role},
    ${region},
    { field: 'revenue', header: 'Revenue', width: 150, align: 'right', renderer: currency },
    { field: 'mrr',     header: 'MRR',     width: 130, align: 'right', renderer: currency },
    ${status},
  ],`;

export const plainRole = `{ field: 'role', header: 'Role', width: 180 }`;
export const plainStatus = `{ field: 'status', header: 'Status', width: 150, renderer: chips }`;

export const variants = [
  {
    id: 'pick',
    label: 'Pick from a list',
    hint: 'Open the Region funnel → a checkbox list of the eight regions. Untick a few and press Apply to keep only the ticked ones. The buttons drive the same in filter from code.',
    code: `// In scope (enterprise): Zengrid, mount, rows, setFilter, currency, chips
// setFilter() turns Region's popup into a checkbox list of its distinct
// values. Ticking a subset applies an { operator: 'in', value: [...] } filter.
const grid = new Zengrid(mount, {
  rowCount: rows.length,
  rowHeight: 40,
${cols(`setFilter({ field: 'region', header: 'Region', width: 160 })`, plainRole, plainStatus)}
});

grid.setData(rows);
`,
    controls: [
      { label: 'Keep APAC + EU-West', action: `grid.filter.set(2, 'in', ['APAC', 'EU-West'])` },
      { label: 'Keep US regions', action: `grid.filter.set(2, 'in', ['US-East', 'US-West'])` },
      { label: 'Clear', action: `grid.filter.clear()` },
    ],
  },
  {
    id: 'search-counts',
    label: 'Search + counts',
    hint: 'The Role funnel lists ten roles with occurrence counts and a search box. Type "eng" to narrow the list; Select all then acts only on the visible (matching) rows. Region also shows counts.',
    code: `// showCount surfaces how many rows carry each value; the search box (miniFilter,
// on by default) narrows the visible rows and Select all acts on just those.
const grid = new Zengrid(mount, {
  rowCount: rows.length,
  rowHeight: 40,
${cols(
  `setFilter({ field: 'region', header: 'Region', width: 160, showCount: true })`,
  `setFilter({ field: 'role', header: 'Role', width: 180, showCount: true })`,
  plainStatus,
)}
});

grid.setData(rows);
`,
    controls: [
      { label: 'Only Analyst', action: `grid.filter.set(1, 'in', ['Analyst'])` },
      { label: 'Clear', action: `grid.filter.clear()` },
    ],
  },
  {
    id: 'custom',
    label: 'Custom values, labels & order',
    hint: 'Status is capitalised via valueFormatter, ordered Active → Trial → Churned via comparator, and drops its search box (miniFilter: false). Region is restricted to a curated subset via a values() function.',
    code: `// valueFormatter labels each value, comparator sets the order, values() curates
// the list, and miniFilter: false hides the search box for a short list.
const STATUS_ORDER = ['Active', 'Trial', 'Churned'];

const grid = new Zengrid(mount, {
  rowCount: rows.length,
  rowHeight: 40,
${cols(
  `setFilter({
      field: 'region', header: 'Region', width: 160,
      // Keep only the EU regions in the list, in a fixed order.
      values: (derived) => derived.filter((r) => r.startsWith('EU-')),
    })`,
  plainRole,
  `setFilter({
      field: 'status', header: 'Status', width: 150, renderer: chips,
      valueFormatter: (v) => v.toUpperCase(),
      comparator: (a, b) => STATUS_ORDER.indexOf(a) - STATUS_ORDER.indexOf(b),
      miniFilter: false,
    })`,
)}
});

grid.setData(rows);
`,
    controls: [
      { label: 'Active only', action: `grid.filter.set(5, 'in', ['Active'])` },
      { label: 'Trial + Churned', action: `grid.filter.set(5, 'in', ['Trial', 'Churned'])` },
      { label: 'Clear', action: `grid.filter.clear()` },
    ],
  },
];
