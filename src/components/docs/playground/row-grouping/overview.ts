import type { DemoVariant } from "../types";

const basic = `// In scope: Zengrid, mount, currency, rowGrouping
// Group the rows by ONE column. rowGrouping() buckets them into collapsible
// header rows — click a header (or its chevron) to open/close it.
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
    { field: 'mrr',     header: 'MRR',     width: 120, renderer: currency },
  ],
});

grouping.attach(grid);
grouping.setData(data);
grid.__grouping = grouping; // let the buttons reach the manager
`;

const aggregates = `// Aggregations summarise each group in its header. Configure them by column
// index; aggLabel formats each value as currency.
const data = rows.slice(0, 200);
const money = (n) => '$' + Math.round(n).toLocaleString('en-US');

const grouping = rowGrouping({
  groupBy: [2],                          // Region
  aggregations: { 3: 'sum', 4: 'avg' },  // 3 = Revenue (sum), 4 = MRR (avg)
  aggLabel: (col, value) =>
    col === 3 ? 'Revenue ' + money(value) : 'Avg MRR ' + money(value),
});

const grid = new Zengrid(mount, {
  rowHeight: 40,
  fullWidthProvider: grouping.provider,
  columns: [
    { field: 'name',    header: 'Name',    width: 200 },
    { field: 'role',    header: 'Role',    width: 150 },
    { field: 'region',  header: 'Region',  width: 140 },
    { field: 'revenue', header: 'Revenue', width: 150, renderer: currency },
    { field: 'mrr',     header: 'MRR',     width: 120, renderer: currency },
  ],
});

grouping.attach(grid);
grouping.setData(data);
grid.__grouping = grouping;
`;

const nested = `// Pass several columns to NEST the groups: Region, then Status inside it.
// groupLabel titles the deeper level, and count still rolls up per group.
const data = rows.slice(0, 200);

const grouping = rowGrouping({
  groupBy: [2, 5],                 // Region → Status
  aggregations: { 3: 'sum' },
  aggLabel: (col, value) => 'Revenue $' + Math.round(value).toLocaleString('en-US'),
  expandedByDefault: false,        // start collapsed — open a region to see its statuses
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
    id: 'basic',
    label: 'Group by a column',
    hint: 'groupBy: [2] buckets by Region. Click a header to expand/collapse. Change the index (try 1 for Role or 5 for Status) and re-run.',
    code: basic,
    controls: [
      { label: 'Expand all', action: 'grid.__grouping.expandAll()' },
      { label: 'Collapse all', action: 'grid.__grouping.collapseAll()' },
    ],
  },
  {
    id: 'aggregates',
    label: 'Aggregations',
    hint: 'aggregations maps column → reducer; aggLabel formats the result. Swap sum/avg, or add { 4: "max" }, and re-run.',
    code: aggregates,
    controls: [
      { label: 'Expand all', action: 'grid.__grouping.expandAll()' },
      { label: 'Collapse all', action: 'grid.__grouping.collapseAll()' },
    ],
  },
  {
    id: 'nested',
    label: 'Nested groups',
    hint: 'groupBy: [2, 5] nests Status inside Region. Starts collapsed (expandedByDefault: false) — open a region, then a status.',
    code: nested,
    controls: [
      { label: 'Expand all', action: 'grid.__grouping.expandAll()' },
      { label: 'Collapse all', action: 'grid.__grouping.collapseAll()' },
    ],
  },
];
