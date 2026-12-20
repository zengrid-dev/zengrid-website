import type { DemoVariant } from "./types";

const setup = `const data = rows.slice(0, 500)
const grid = new Zengrid(mount, {
  rowCount: data.length, rowHeight: 38,
  columns: [
    { field: 'name', header: 'Name', width: 170, sortable: true },
    { field: 'role', header: 'Role', width: 145, filterable: true },
    { field: 'region', header: 'Office', width: 120, filterable: true },
    { field: 'sales', header: 'Sales', width: 135, sortable: true, renderer: currency }
  ]
})
grid.setData(data)`;

export const stateExamples: DemoVariant[] = [
  {
    id: "snapshot", label: "Snapshot",
    hint: "Save a view, change the sort or filter, then restore the saved settings.",
    code: `${setup}

let saved = grid.state.getSnapshot()
function describe(label) {
  const view = grid.state.getSnapshot()
  report(label + ' · Sort keys ' + view.sortState.length
    + ' · Filters ' + view.filterState.length)
}
function save() {
  saved = grid.state.getSnapshot()
  describe('Saved')
}
function restore() {
  grid.state.applySnapshot(saved)
  describe('Restored')
}
describe('Initial view')`,
    controls: [
      { label: "Save view", action: "save()" },
      { label: "Sort and filter", action: `grid.sort.toggle(3); grid.filter.set(2, 'equals', 'APAC'); describe('Changed')` },
      { label: "Restore view", action: "restore()" },
    ],
  },
  {
    id: "events", label: "Events",
    hint: "Select a range or sort Name. Edit the callbacks to report different event fields.",
    code: `${setup}

grid.on('sort:change', e => report('Sort keys · ' + e.sortState.length))
grid.on('filter:change', () => report('Filters · ' + grid.filter.getState().length))
grid.on('selection:change', e => report('Ranges · ' + e.ranges.length))
grid.on('scroll', e => report('Rows ' + (e.firstRow + 1) + '–' + (e.lastRow + 1)))`,
    controls: [
      { label: "Toggle sort", action: "grid.sort.toggle(0)" },
      { label: "Only designers", action: "grid.filter.set(1, 'equals', 'Designer')" },
      { label: "Clear filters", action: "grid.filter.clear()" },
    ],
  },
];
