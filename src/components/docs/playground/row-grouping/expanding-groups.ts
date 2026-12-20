import type { DemoVariant } from "../types";

const levels = `// In scope: Zengrid, mount, currency, rowGrouping
// Three nesting levels: Region -> Role -> Status. groupDefaultExpanded:1 opens
// only the top (Region) banners on load. Use the controls to expandToLevel(n) —
// the same knob applied live — or collapse everything back down.
const data = rows.slice(0, 120);

const grouping = rowGrouping({
  groupBy: [2, 1, 5],               // Region -> Role -> Status
  groupDefaultExpanded: 1,          // only Region banners open on load
});

const grid = new Zengrid(mount, {
  rowHeight: 38,
  fullWidthProvider: grouping.provider,
  columns: [
    { field: 'name',    header: 'Name',    width: 190 },
    { field: 'role',    header: 'Role',    width: 160 },
    { field: 'region',  header: 'Region',  width: 130 },
    { field: 'revenue', header: 'Revenue', width: 150, renderer: currency },
    { field: 'status',  header: 'Status',  width: 120 },
  ],
});

grouping.attach(grid);
grouping.setData(data);
grid.__grouping = grouping;
`;

const api = `// Drive expansion from code. This groups by Region only, and logs every
// toggle via onExpandedChanged — open the console and click a banner (or a
// control button) to watch it fire. setExpanded(path, open) targets one group
// by its key chain; for a top-level group that's just [region].
const data = rows.slice(0, 160);

const grouping = rowGrouping({
  groupBy: [2],                     // Region
  aggregations: { 3: 'sum' },
  aggLabel: (col, value) =>
    'Revenue $' + Math.round(Number(value)).toLocaleString('en-US'),
  onExpandedChanged: ({ path, expanded }) =>
    console.log('group', JSON.stringify(path), expanded ? 'expanded' : 'collapsed'),
});

const grid = new Zengrid(mount, {
  rowHeight: 38,
  fullWidthProvider: grouping.provider,
  columns: [
    { field: 'name',    header: 'Name',    width: 190 },
    { field: 'role',    header: 'Role',    width: 160 },
    { field: 'region',  header: 'Region',  width: 130 },
    { field: 'revenue', header: 'Revenue', width: 150, renderer: currency },
  ],
});

grouping.attach(grid);
grouping.setData(data);
grid.__grouping = grouping;
`;

const persist = `// Save & restore the exact expansion state. Collapse a few Region banners by
// hand, hit "Save state" to snapshot which are closed, "Expand all" to blow it
// away, then "Restore" — the same regions close again. getCollapsedPaths()
// returns a plain string[] you can drop into local storage or a URL.
const data = rows.slice(0, 160);

const grouping = rowGrouping({
  groupBy: [2],                     // Region
});

const grid = new Zengrid(mount, {
  rowHeight: 38,
  fullWidthProvider: grouping.provider,
  columns: [
    { field: 'name',    header: 'Name',    width: 190 },
    { field: 'role',    header: 'Role',    width: 160 },
    { field: 'region',  header: 'Region',  width: 130 },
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
    id: 'levels',
    label: 'Default & expand-to-level',
    hint: 'groupDefaultExpanded:1 opens only the Region banners. The controls call expandToLevel(n) — open the first n levels live — or collapse all. Level 3 reveals the leaf rows under Region -> Role -> Status.',
    code: levels,
    controls: [
      { label: 'Level 1', action: 'grid.__grouping.expandToLevel(1)' },
      { label: 'Level 2', action: 'grid.__grouping.expandToLevel(2)' },
      { label: 'Level 3 (rows)', action: 'grid.__grouping.expandToLevel(3)' },
      { label: 'Collapse all', action: 'grid.__grouping.expandToLevel(0)' },
    ],
  },
  {
    id: 'api',
    label: 'Expand from the API',
    hint: 'setExpanded/toggle target one group by its key chain; expandAll/collapseAll do the lot. onExpandedChanged logs every toggle to the console. A top-level group\'s path is just [region].',
    code: api,
    controls: [
      { label: 'Open EU-West', action: "grid.__grouping.setExpanded(['EU-West'], true)" },
      { label: 'Close EU-West', action: "grid.__grouping.setExpanded(['EU-West'], false)" },
      { label: 'Toggle APAC', action: "grid.__grouping.toggle(['APAC'])" },
      { label: 'Expand all', action: 'grid.__grouping.expandAll()' },
      { label: 'Collapse all', action: 'grid.__grouping.collapseAll()' },
    ],
  },
  {
    id: 'persist',
    label: 'Save & restore state',
    hint: 'Collapse a few Region banners by hand, Save state (snapshots getCollapsedPaths), Expand all, then Restore — setCollapsedPaths reinstates the exact same closed set. That string[] is what you would persist.',
    code: persist,
    controls: [
      { label: 'Save state', action: 'grid.__saved = grid.__grouping.getCollapsedPaths(); console.log("saved", grid.__saved)' },
      { label: 'Expand all', action: 'grid.__grouping.expandAll()' },
      { label: 'Restore', action: 'grid.__grouping.setCollapsedPaths(grid.__saved || [])' },
    ],
  },
];
