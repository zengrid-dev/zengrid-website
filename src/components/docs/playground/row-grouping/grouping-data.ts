import type { DemoVariant } from "../types";

const choose = `// In scope: Zengrid, mount, currency, rowGrouping
// groupBy takes source COLUMN INDICES, outermost first. The buttons below call
// setGroupBy(...) to re-group the SAME grid live — no rebuild.
const data = rows.slice(0, 200);

const grouping = rowGrouping({ groupBy: [2] }); // 2 = Region

const grid = new Zengrid(mount, {
  rowHeight: 40,
  fullWidthProvider: grouping.provider,
  columns: [
    { field: 'name',    header: 'Name',    width: 200 },
    { field: 'role',    header: 'Role',    width: 150 },
    { field: 'region',  header: 'Region',  width: 140 },
    { field: 'revenue', header: 'Revenue', width: 150, renderer: currency },
    { field: 'status',  header: 'Status',  width: 120 },
  ],
});

grouping.attach(grid);
grouping.setData(data);
grid.__grouping = grouping; // let the buttons reach the manager
`;

const runtime = `// Add and remove grouping LEVELS at runtime. Start grouped by Region, then
// nest Status inside it, then drop a level — all without rebuilding the grid.
const data = rows.slice(0, 200);

const grouping = rowGrouping({
  groupBy: [2],                  // Region
  aggregations: { 3: 'sum' },    // 3 = Revenue
  aggLabel: (col, v) => 'Revenue $' + Math.round(v).toLocaleString('en-US'),
});

const grid = new Zengrid(mount, {
  rowHeight: 40,
  fullWidthProvider: grouping.provider,
  columns: [
    { field: 'name',    header: 'Name',    width: 200 },
    { field: 'role',    header: 'Role',    width: 150 },
    { field: 'region',  header: 'Region',  width: 140 },
    { field: 'revenue', header: 'Revenue', width: 150, renderer: currency },
    { field: 'status',  header: 'Status',  width: 120 },
  ],
});

grouping.attach(grid);
grouping.setData(data);
grid.__grouping = grouping;
`;

const derived = `// keyGetter derives the group key from the whole row. Here Revenue (col 3) is
// bucketed into bands instead of grouping on every distinct number.
const data = rows.slice(0, 200);

const band = (n) =>
  n >= 200000 ? 'Enterprise ($200k+)'
  : n >= 100000 ? 'Mid-market ($100k-200k)'
  : 'SMB (under $100k)';

const order = ['SMB (under $100k)', 'Mid-market ($100k-200k)', 'Enterprise ($200k+)'];

const grouping = rowGrouping({
  groupBy: [
    { col: 3, keyGetter: (row) => band(row[3]),
      comparator: (a, b) => order.indexOf(a) - order.indexOf(b) },
  ],
  aggregations: { 3: 'sum' },
  aggLabel: (col, v) => 'Total $' + Math.round(v).toLocaleString('en-US'),
});

const grid = new Zengrid(mount, {
  rowHeight: 40,
  fullWidthProvider: grouping.provider,
  columns: [
    { field: 'name',    header: 'Name',    width: 200 },
    { field: 'role',    header: 'Role',    width: 150 },
    { field: 'region',  header: 'Region',  width: 140 },
    { field: 'revenue', header: 'Revenue', width: 150, renderer: currency },
    { field: 'status',  header: 'Status',  width: 120 },
  ],
});

grouping.attach(grid);
grouping.setData(data);
grid.__grouping = grouping;
`;

export const variants: DemoVariant[] = [
  {
    id: 'choose',
    label: 'Choose columns',
    hint: 'groupBy is a list of source column indices. The buttons call setGroupBy(...) to re-group live — try editing the initial groupBy too.',
    code: choose,
    controls: [
      { label: 'By Role', action: 'grid.__grouping.setGroupBy([1])' },
      { label: 'By Region', action: 'grid.__grouping.setGroupBy([2])' },
      { label: 'By Status', action: 'grid.__grouping.setGroupBy([5])' },
      { label: 'Ungroup', action: 'grid.__grouping.setGroupBy([])' },
    ],
  },
  {
    id: 'runtime',
    label: 'Add / remove levels',
    hint: 'addGroup / removeGroup change nesting one level at a time. Nest Status under Region, then drop Region — the grid re-buckets in place.',
    code: runtime,
    controls: [
      { label: '+ Status', action: 'grid.__grouping.addGroup(5)' },
      { label: '- Status', action: 'grid.__grouping.removeGroup(5)' },
      { label: '- Region', action: 'grid.__grouping.removeGroup(2)' },
      { label: 'Reset to Region', action: 'grid.__grouping.setGroupBy([2])' },
    ],
  },
  {
    id: 'derived',
    label: 'Derived keys',
    hint: 'A { col, keyGetter } spec buckets by a computed value — here revenue bands. comparator orders the bands SMB to Enterprise.',
    code: derived,
    controls: [
      { label: 'Expand all', action: 'grid.__grouping.expandAll()' },
      { label: 'Collapse all', action: 'grid.__grouping.collapseAll()' },
    ],
  },
];
