export const tokens = `// In scope: Zengrid, mount, rows, currency, chips, filterTheme
// Click the filter funnel on any column header to open the themed popup.
const data = rows.slice(0, 60).map((r) => r.slice());

const grid = new Zengrid(mount, {
  rowCount: data.length,
  rowHeight: 40,
  columns: [
    { field: 'name',    header: 'Name',    width: 220, filterable: true },
    { field: 'role',    header: 'Role',    width: 190, filterable: true },
    { field: 'region',  header: 'Region',  width: 150, filterable: true },
    { field: 'revenue', header: 'Revenue', width: 160, align: 'right', renderer: currency, filterable: true, filterType: 'number' },
    { field: 'status',  header: 'Status',  width: 130, renderer: chips, filterable: true },
  ],
});
grid.setData(data);

// Enterprise: retint the popup at the token level. Edit these and re-open a popup.
filterTheme(grid, {
  tokens: {
    '--zg-filter-radius': '14px',
    '--zg-filter-accent': '#7c3aed',
    '--zg-filter-condition-bg': 'rgba(124, 58, 237, 0.08)',
  },
});
`;

export const parts = `// Per-part classes + inline styles. Inject the class CSS once (self-contained).
if (!document.getElementById('demo-filter-parts')) {
  const style = document.createElement('style');
  style.id = 'demo-filter-parts';
  style.textContent = \`
    .demo-apply { text-transform: uppercase; letter-spacing: .04em; }
    .demo-condition { border-style: dashed !important; }
  \`;
  document.head.appendChild(style);
}

const data = rows.slice(0, 60).map((r) => r.slice());

const grid = new Zengrid(mount, {
  rowCount: data.length,
  rowHeight: 40,
  columns: [
    { field: 'name',    header: 'Name',    width: 220, filterable: true },
    { field: 'role',    header: 'Role',    width: 190, filterable: true },
    { field: 'revenue', header: 'Revenue', width: 160, align: 'right', renderer: currency, filterable: true, filterType: 'number' },
    { field: 'status',  header: 'Status',  width: 130, renderer: chips, filterable: true },
  ],
});
grid.setData(data);

// Target individual parts by name — add a class, an inline style, or both.
filterTheme(grid, {
  parts: {
    applyBtn:      { class: 'demo-apply' },
    conditionRow:  { class: 'demo-condition' },
    valueInput:    { style: { fontWeight: '600' } },
    title:         { style: { color: '#7c3aed' } },
  },
});
`;

export const render = `// Full slot override: replace the popup title with your own DOM.
const data = rows.slice(0, 60).map((r) => r.slice());

const grid = new Zengrid(mount, {
  rowCount: data.length,
  rowHeight: 40,
  columns: [
    { field: 'name',   header: 'Name',   width: 220, filterable: true },
    { field: 'role',   header: 'Role',   width: 190, filterable: true },
    { field: 'region', header: 'Region', width: 150, filterable: true },
    { field: 'status', header: 'Status', width: 130, renderer: chips, filterable: true },
  ],
});
grid.setData(data);

// render.title returns a custom element that becomes the popup's title part.
filterTheme(grid, {
  tokens: { '--zg-filter-accent': '#0ea5e9' },
  render: {
    title: (ctx) => {
      const el = document.createElement('div');
      el.style.cssText = 'font-weight:700;display:flex;align-items:center;gap:6px';
      const label = ctx.columnDef.header?.text ?? ctx.columnDef.header ?? ctx.columnDef.field;
      el.innerHTML = '<span>🔎</span><span>Filter · ' + label + '</span>';
      return el;
    },
  },
});
`;

export const variants = [
  { id: 'tokens', label: 'Tokens', hint: 'Override --zg-filter-* to retint the whole popup. Open a column funnel, then edit the token values and re-open.', code: tokens },
  { id: 'parts', label: 'Per-part class / style', hint: 'parts targets one piece at a time — applyBtn, conditionRow, valueInput, title… Add a class or an inline style.', code: parts },
  { id: 'render', label: 'Render slot override', hint: 'render.title returns custom DOM that replaces the title part entirely. ctx carries columnDef + dataCol.', code: render },
];
