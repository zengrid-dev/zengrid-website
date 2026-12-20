export const variants = [
  {
    id: 'toolbar',
    label: 'Keyboard & toolbar',
    hint: "Double-click a Name/Role/Revenue cell, change it, press Enter. Then use Undo/Redo — the buttons enable/disable from onChange, and Ctrl/⌘+Z / Ctrl+Y work once you've clicked into the grid. Edit a few cells, then step all the way back and forward.",
    code: `// In scope (enterprise): undoRedo
// Row shape: [name, role, revenue]
const data = [
  ['Acme Corp', 'Enterprise', 120000],
  ['Globex', 'Growth', 48000],
  ['Initech', 'Starter', 9000],
  ['Umbrella', 'Enterprise', 210000],
  ['Soylent', 'Growth', 63000],
];

const grid = new Zengrid(mount, {
  rowCount: data.length,
  rowHeight: 44,
  columns: [
    { field: 'name',    header: 'Name',    width: 200, editable: true, editor: 'text' },
    { field: 'role',    header: 'Role',    width: 160, editable: true, editor: 'text' },
    { field: 'revenue', header: 'Revenue', width: 160, editable: true, editor: 'number', renderer: currency },
  ],
});

grid.setData(data);

// A tiny toolbar whose buttons reflect onChange and drive the handle.
const play = mount.closest('.zg-play');
let bar = play && play.querySelector('.zg-undo-bar');
if (play && !bar) {
  bar = document.createElement('div');
  bar.className = 'zg-undo-bar';
  bar.style.cssText = 'display:flex;gap:.5rem;align-items:center;padding:.5rem .7rem;font-family:var(--font-mono);font-size:12px;font-weight:600;color:var(--muted);background:var(--surface-2);border-bottom:1px solid var(--border-soft)';
  bar.innerHTML = '<button class="u" style="cursor:pointer">↶ Undo</button><button class="r" style="cursor:pointer">↷ Redo</button><span class="c"></span>';
  mount.parentElement.insertBefore(bar, mount);
}
const undoBtn = bar && bar.querySelector('.u');
const redoBtn = bar && bar.querySelector('.r');
const counts  = bar && bar.querySelector('.c');

const history = undoRedo(grid, {
  onChange: (s) => {
    if (undoBtn) undoBtn.disabled = !s.canUndo;
    if (redoBtn) redoBtn.disabled = !s.canRedo;
    if (counts)  counts.textContent = s.undoCount + ' undo · ' + s.redoCount + ' redo';
  },
});
if (undoBtn) undoBtn.onclick = () => history.undo();
if (redoBtn) redoBtn.onclick = () => history.redo();
`,
  },
  {
    id: 'grouping',
    label: 'Grouped vs discrete',
    hint: "This grid sets undoRedo:{ enableCommandGrouping:false } so every single edit is its own undo step. Edit several cells, then click Undo repeatedly (or Ctrl/⌘+Z) — each press reverts exactly one edit. Flip enableCommandGrouping back to true and quick edits collapse into one step.",
    code: `// enableCommandGrouping:false → one undo step per edit (GridOptions.undoRedo).
const data = [
  ['Q1 Launch',   'Planned',  4],
  ['Q2 Migration','Active',   9],
  ['Q3 Audit',    'Planned',  2],
  ['Q4 Roadmap',  'Blocked',  6],
];

const grid = new Zengrid(mount, {
  rowCount: data.length,
  rowHeight: 44,
  // History tuning is core config — applies with or without the helper.
  undoRedo: {
    enableCommandGrouping: false, // try: true (edits within 1s collapse)
    maxHistorySize: 50,
  },
  columns: [
    { field: 'task',   header: 'Task',   width: 200, editable: true, editor: 'text' },
    { field: 'status', header: 'Status', width: 150, editable: true, editor: 'text' },
    { field: 'points', header: 'Points', width: 120, editable: true, editor: 'number' },
  ],
});

grid.setData(data);

// Live step counter so you can watch each edit become its own step.
const play = mount.closest('.zg-play');
let out = play && play.querySelector('.zg-undo-count');
if (play && !out) {
  out = document.createElement('pre');
  out.className = 'zg-undo-count';
  out.style.cssText = 'margin:0;padding:.5rem .7rem;font-family:var(--font-mono);font-size:12px;font-weight:600;color:var(--muted);background:var(--surface-2);border-bottom:1px solid var(--border-soft)';
  mount.parentElement.insertBefore(out, mount);
}

const history = undoRedo(grid, {
  onChange: (s) => { if (out) out.textContent = 'History → ' + s.undoCount + ' undo / ' + s.redoCount + ' redo'; },
});
`,
    controls: [
      { label: '↶ Undo', action: `grid.undoRedo.undo()` },
      { label: '↷ Redo', action: `grid.undoRedo.redo()` },
      { label: 'Clear history', action: `grid.undoRedo.clear()` },
    ],
  },
  {
    id: 'api',
    label: 'Programmatic (community API)',
    hint: "The history itself is community: grid.undoRedo works even without the helper. Here keyboard:false — the buttons drive grid.undoRedo directly. Edit cells, then step through with the controls; the readout shows getState() from the enterprise handle.",
    code: `// The core grid.undoRedo facade is available on every grid (community).
const data = [
  ['Ada Lovelace',   'Engineering', 'active'],
  ['Grace Hopper',   'Compilers',   'active'],
  ['Alan Turing',    'Research',    'trial'],
  ['Katherine Johnson','Orbital',   'active'],
];

const grid = new Zengrid(mount, {
  rowCount: data.length,
  rowHeight: 44,
  columns: [
    { field: 'name', header: 'Name', width: 220, editable: true, editor: 'text' },
    { field: 'team', header: 'Team', width: 180, editable: true, editor: 'text' },
    { field: 'plan', header: 'Plan', width: 140, editable: true, editor: 'text' },
  ],
});

grid.setData(data);

const play = mount.closest('.zg-play');
let out = play && play.querySelector('.zg-undo-state');
if (play && !out) {
  out = document.createElement('pre');
  out.className = 'zg-undo-state';
  out.style.cssText = 'margin:0;padding:.5rem .7rem;font-family:var(--font-mono);font-size:12px;font-weight:600;color:var(--muted);background:var(--surface-2);border-bottom:1px solid var(--border-soft)';
  mount.parentElement.insertBefore(out, mount);
}

// keyboard:false — no shortcuts bound; we drive everything from the API.
const history = undoRedo(grid, { keyboard: false });
grid.say = () => { if (out) { const s = history.getState(); out.textContent = 'getState() → canUndo:' + s.canUndo + '  canRedo:' + s.canRedo + '  (' + s.undoCount + '/' + s.redoCount + ')'; } };
history.onChange(grid.say);
grid.say();
`,
    controls: [
      { label: 'grid.undoRedo.undo()', action: `grid.undoRedo.undo()` },
      { label: 'grid.undoRedo.redo()', action: `grid.undoRedo.redo()` },
      { label: 'canUndo / canRedo', action: `grid.say && grid.say()` },
      { label: 'clear()', action: `grid.undoRedo.clear()` },
    ],
  },
];
