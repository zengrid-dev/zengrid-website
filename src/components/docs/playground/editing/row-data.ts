export const variants = [
  {
    id: 'setdata',
    label: 'setData (community)',
    hint: "The community baseline. Click a row to select it, then 'Reverse order' — setData swaps the whole dataset and the selection stays on the same POSITION (row 1), now a different company. This is why a raw replace loses your selection. The next tab fixes it.",
    code: `// Community: grid.setData replaces the whole dataset in one batch.
// Row shape: [id, company, region, mrr]
let data = [
  ['C-01', 'Acme Corp',  'APAC',    12000],
  ['C-02', 'Globex',     'EU-West',  8400],
  ['C-03', 'Initech',    'APAC',     5100],
  ['C-04', 'Umbrella',   'MEA',      9900],
  ['C-05', 'Soylent',    'EU-West',  4300],
  ['C-06', 'Hooli',      'APAC',    15200],
];

const grid = new Zengrid(mount, {
  rowCount: data.length,
  rowHeight: 40,
  enableMultiSelection: true,
  selectionType: 'row',
  columns: [
    { field: 'id',      header: 'ID',      width: 90 },
    { field: 'company', header: 'Company', width: 180 },
    { field: 'region',  header: 'Region',  width: 130 },
    { field: 'mrr',     header: 'MRR',     width: 120 },
  ],
});
grid.setData(data);

// The buttons below call these — a stand-in for your app pushing new data.
grid.reverse = () => { data = data.slice().reverse(); grid.setData(data); };
grid.reset   = () => {
  data = data.slice().sort((a, b) => a[0].localeCompare(b[0]));
  grid.setData(data);
};
`,
    controls: [
      { label: 'Select row 1 (Globex)', action: `grid.selection.selectRows(1, 1)` },
      { label: 'Reverse order', action: `grid.reverse()` },
      { label: 'Reset', action: `grid.reset()` },
    ],
  },
  {
    id: 'immutable',
    label: 'batchRowData (keep selection)',
    hint: "Same data, now wrapped with batchRowData({ getRowId }). Select Globex, then 'Reverse order' — the selection FOLLOWS the record to its new position (row 4) instead of staying put. Scroll is held too. That's identity-aware updating.",
    code: `// Enterprise: batchRowData wraps setData with identity-aware updates.
// Row shape: [id, company, region, mrr]
let data = [
  ['C-01', 'Acme Corp',  'APAC',    12000],
  ['C-02', 'Globex',     'EU-West',  8400],
  ['C-03', 'Initech',    'APAC',     5100],
  ['C-04', 'Umbrella',   'MEA',      9900],
  ['C-05', 'Soylent',    'EU-West',  4300],
  ['C-06', 'Hooli',      'APAC',    15200],
];

const grid = new Zengrid(mount, {
  rowCount: data.length,
  rowHeight: 40,
  enableMultiSelection: true,
  selectionType: 'row',
  columns: [
    { field: 'id',      header: 'ID',      width: 90 },
    { field: 'company', header: 'Company', width: 180 },
    { field: 'region',  header: 'Region',  width: 130 },
    { field: 'mrr',     header: 'MRR',     width: 120 },
  ],
});
grid.setData(data);

// Identity = the id column. Now selection tracks the RECORD, not the position.
batchRowData(grid, { getRowId: (row) => row[0] });
grid.reverse = () => { data = data.slice().reverse(); grid.setData(data); };
grid.reset   = () => {
  data = data.slice().sort((a, b) => a[0].localeCompare(b[0]));
  grid.setData(data);
};
`,
    controls: [
      { label: 'Select row 1 (Globex)', action: `grid.selection.selectRows(1, 1)` },
      { label: 'Reverse order', action: `grid.reverse()` },
      { label: 'Reset', action: `grid.reset()` },
    ],
  },
  {
    id: 'delta',
    label: 'Delta report',
    hint: "onDataChanged reports what each swap changed. Click 'Add + update + remove' — the readout below the grid shows added:1, removed:1, updated:1, moved (rows shifted). getRowId makes those tallies exact even as rows reorder.",
    code: `// onDataChanged hands you a delta: what was added / removed / updated / moved.
// Row shape: [id, company, region, mrr]
let data = [
  ['C-01', 'Acme Corp',  'APAC',    12000],
  ['C-02', 'Globex',     'EU-West',  8400],
  ['C-03', 'Initech',    'APAC',     5100],
  ['C-04', 'Umbrella',   'MEA',      9900],
];

const grid = new Zengrid(mount, {
  rowCount: data.length,
  rowHeight: 40,
  columns: [
    { field: 'id',      header: 'ID',      width: 90 },
    { field: 'company', header: 'Company', width: 180 },
    { field: 'region',  header: 'Region',  width: 130 },
    { field: 'mrr',     header: 'MRR',     width: 120 },
  ],
});
grid.setData(data);

// A small readout under the grid so you can see the delta (reused across runs).
let out = mount.parentElement.querySelector('.zg-batch-readout');
if (!out) {
  out = document.createElement('div');
  out.className = 'zg-batch-readout';
  out.style.cssText = 'margin-top:8px;font:13px ui-monospace,monospace;opacity:0.85';
  mount.after(out);
}
out.textContent = 'Δ waiting for an update…';

batchRowData(grid, {
  getRowId: (row) => row[0],
  onDataChanged: (d) => {
    out.textContent =
      'Δ added:' + d.added + '  removed:' + d.removed +
      '  updated:' + d.updated + '  moved:' + d.moved +
      '  unchanged:' + d.unchanged;
  },
});

grid.churn = () => {
  data = [
    ['C-02', 'Globex',    'EU-West',  8400],   // moved up
    ['C-03', 'Initech',   'APAC',     7777],   // value updated
    ['C-04', 'Umbrella',  'MEA',      9900],
    ['C-05', 'Soylent',   'EU-West',  4300],   // added (C-01 removed)
  ];
  grid.setData(data);
};
`,
    controls: [
      { label: 'Add + update + remove', action: `grid.churn()` },
    ],
  },
];
