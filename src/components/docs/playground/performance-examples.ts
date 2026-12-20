import type { DemoVariant } from "./types";

export const performanceExamples: DemoVariant[] = [10_000, 100_000, 500_000].map(count => ({
  id: String(count),
  label: count.toLocaleString("en-US") + " rows",
  hint: "Jump to the middle, then change overscanRows and compare active cells.",
  code: `const count = ${count}
const grid = new Zengrid(mount, {
  rowCount: count, rowHeight: 36, overscanRows: 4,
  columns: [
    { field: 'id', header: 'ID', width: 95, align: 'right' },
    { field: 'account', header: 'Account', width: 165 },
    { field: 'region', header: 'Region', width: 120 },
    { field: 'sales', header: 'Sales', width: 150, renderer: currency }
  ]
})
grid.setData(Array.from({ length: count }, (_, i) => {
  const sample = rows[i % rows.length]
  return [i + 1, 'Account ' + (i + 1), sample[2], sample[3]]
}))

function measure(label, first, last, active) {
  const pool = grid.getStats().poolStats
  report(label + ' · Rows ' + (first + 1) + '–' + (last + 1)
    + ' · ' + active + ' active cells · ' + pool.total + ' total cells')
}

grid.on('scroll', ({ firstRow, lastRow, renderedNodes }) => {
  measure('Scroll event', firstRow, lastRow, renderedNodes)
})
function inspect() {
  const range = grid.scroll.getVisibleRange()
  measure('Current pool', range.startRow, range.endRow - 1, grid.getStats().poolStats.active)
}
inspect()`,
  controls: [
    { label: "First row", action: "grid.scroll.toCell(0, 0)" },
    { label: "Jump to middle", action: "grid.scroll.toCell(Math.floor(count / 2), 0)" },
    { label: "Inspect pool", action: "inspect()" },
    { label: "Last row", action: "grid.scroll.toCell(count - 1, 0)" },
  ]
}));
