import type { DemoVariant } from '../docs/playground/types';

export const review: DemoVariant = {
  id: 'review', label: 'Validate orders',
  hint: 'Click a quantity, enter a positive whole number and press Enter. Review the remaining errors or change the rule in the editor.',
  code: `const orders = [
  ['PO-301', 'Cable', -4],
  ['PO-302', 'Adapter', 12],
  ['PO-303', 'Plug', 0],
  ['PO-304', 'Dock', 3]
]
const valid = n => Number.isInteger(n) && n > 0
const status = n => valid(n) ? 'Ready' : 'Check quantity'
const grid = new Zengrid(mount, {
  rowCount: orders.length, colCount: 4, colWidth: 125, rowHeight: 42,
  editing: { singleClick: true, invalidEditMode: 'block' },
  columns: [
    { field: 'id', header: 'Order', width: 100 },
    { field: 'item', header: 'Part', width: 115 },
    { field: 'qty', header: 'Quantity', width: 110,
      editable: true, editor: 'text',
      valueParser: ({ newValue }) => Number(newValue),
      validator: ({ value }) => valid(value) || 'Enter a positive whole number',
      valueSetter: ({ newValue, setValue }) => {
        setValue('qty', newValue)
        setValue('review', status(newValue))
      }
    },
    { field: 'review', header: 'Review', width: Math.max(165, mount.clientWidth - 325), filterable: true }
  ]
})
grid.setData(orders.map(r => [...r, status(r[2])]))
function check() {
  const errors = orders.filter((_, i) => !valid(grid.rows.getSourceValue(i, 2)))
  report(errors.length ? 'Check ' + errors.map(r => r[0]).join(', ') : 'All orders are valid')
}
grid.on('edit:commit', check)
check()`,
  controls: [
    { label: 'Show errors', action: "grid.filter.set(3, 'equals', 'Check quantity')" },
    { label: 'All orders', action: 'grid.filter.clear()' },
    { label: 'Recheck', action: 'check()' },
  ],
};
