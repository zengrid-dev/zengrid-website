import type { DemoVariant } from "../types";

const cols = (region: string) => `const columns = [
    { field: 'name',    header: 'Name',    width: 200 },
    { field: 'role',    header: 'Role',    width: 180 },
    ${region},
    { field: 'revenue', header: 'Revenue', width: 150, align: 'right', renderer: currency },
    { field: 'mrr',     header: 'MRR',     width: 130, align: 'right', renderer: currency },
    { field: 'status',  header: 'Status',  width: 150, renderer: chips },
  ];`;

const readout = `  // A small readout so you can see what the read methods return.
  const play = mount.closest('.zg-play');
  let out = play && play.querySelector('.zg-api-readout');
  if (play && !out) {
    out = document.createElement('pre');
    out.className = 'zg-api-readout';
    out.style.cssText = 'margin:0;padding:.5rem .7rem;font-family:var(--font-mono);font-size:11px;font-weight:600;color:var(--muted);background:var(--surface-2);border-bottom:1px solid var(--border-soft);white-space:pre-wrap';
    mount.parentElement.insertBefore(out, mount);
  }
  grid.say = (m) => { if (out) out.textContent = m; };
  grid.say('Ready — click a control to drive the List Filter from code.');`;

export const variants: DemoVariant[] = [
  {
    id: 'model',
    label: 'Read & set the model',
    hint: 'getValues() lists every region; setModel({ values }) applies a selection; getModel() reads it back ({ values } or null); selectAll() clears the filter. Watch the readout and the grid.',
    code: `// In scope (enterprise): Zengrid, mount, rows, setFilter, setFilterApi, currency, chips
${cols(`setFilter({ field: 'region', header: 'Region', width: 160 })`)}

const grid = new Zengrid(mount, { columns, rowCount: rows.length, rowHeight: 40 });
grid.setData(rows);

// setFilterApi(grid, columns, 2) — 2 is Region's column index. The handle reads
// and drives the same 'in' filter the popup applies, in terms of values.
grid.regionApi = setFilterApi(grid, columns, 2);
${readout}
`,
    controls: [
      { label: 'getValues()', action: `grid.say('getValues() → ' + grid.regionApi.getValues().join(', '))` },
      { label: "setModel({ values: ['APAC','EU-West'] })", action: `grid.regionApi.setModel({ values: ['APAC', 'EU-West'] }); grid.say("setModel({ values: ['APAC','EU-West'] }) applied")` },
      { label: 'getModel()', action: `const m = grid.regionApi.getModel(); grid.say('getModel() → ' + (m ? JSON.stringify(m.values) : 'null  (no filter)'))` },
      { label: 'selectAll()', action: `grid.regionApi.selectAll(); grid.say('selectAll() → filter cleared, all rows show')` },
    ],
  },
  {
    id: 'toggle',
    label: 'Toggle individual values',
    hint: 'selectValue / deselectValue flip one value at a time; isValueSelected(v) reports whether it currently passes; deselectAll() empties the selection (no rows). No need to rebuild the whole in list yourself.',
    code: `// selectValue/deselectValue add or remove a single value; isValueSelected(v)
// tests it. Starting from no filter, everything is selected.
${cols(`setFilter({ field: 'region', header: 'Region', width: 160, showCount: true })`)}

const grid = new Zengrid(mount, { columns, rowCount: rows.length, rowHeight: 40 });
grid.setData(rows);

grid.regionApi = setFilterApi(grid, columns, 2);
${readout}
`,
    controls: [
      { label: "deselectValue('APAC')", action: `grid.regionApi.deselectValue('APAC'); grid.say("deselectValue('APAC') → APAC rows hidden")` },
      { label: "selectValue('APAC')", action: `grid.regionApi.selectValue('APAC'); grid.say("selectValue('APAC') → APAC rows back")` },
      { label: "isValueSelected('APAC')", action: `grid.say("isValueSelected('APAC') → " + grid.regionApi.isValueSelected('APAC'))` },
      { label: 'deselectAll()', action: `grid.regionApi.deselectAll(); grid.say('deselectAll() → nothing selected, no rows')` },
      { label: 'selectAll()', action: `grid.regionApi.selectAll(); grid.say('selectAll() → all rows')` },
    ],
  },
  {
    id: 'derived',
    label: 'Mirrors the column’s list',
    hint: 'Region supplies a curated, custom-ordered, uppercased value list. getValues() returns exactly that list (same values, same order) — the API mirrors the popup — and setModel drives it. Try getValues() then Isolate first two.',
    code: `// The API's value list honours the column's values()/comparator/valueFormatter,
// so getValues() matches the popup. Here Region is curated to EU + APAC, ordered,
// and uppercased in the popup — getValues() returns the same underlying values.
const ORDER = ['APAC', 'EU-West', 'EU-North', 'EU-South'];
${cols(`setFilter({
      field: 'region', header: 'Region', width: 160,
      values: (derived) => derived.filter((r) => ORDER.includes(r)),
      comparator: (a, b) => ORDER.indexOf(a) - ORDER.indexOf(b),
      valueFormatter: (v) => v.toUpperCase(),
    })`)}

const grid = new Zengrid(mount, { columns, rowCount: rows.length, rowHeight: 40 });
grid.setData(rows);

grid.regionApi = setFilterApi(grid, columns, 2);
${readout}
`,
    controls: [
      { label: 'getValues()', action: `grid.say('getValues() → ' + grid.regionApi.getValues().join(', '))` },
      { label: 'Isolate first two', action: `const first = grid.regionApi.getValues().slice(0, 2); grid.regionApi.setModel({ values: first }); grid.say('setModel({ values: ' + JSON.stringify(first) + ' })')` },
      { label: 'getModel()', action: `const m = grid.regionApi.getModel(); grid.say('getModel() → ' + (m ? JSON.stringify(m.values) : 'null  (no filter)'))` },
      { label: 'selectAll()', action: `grid.regionApi.selectAll(); grid.say('selectAll() → filter cleared')` },
    ],
  },
];
