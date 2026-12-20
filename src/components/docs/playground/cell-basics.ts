import type { DemoVariant } from './types';

export const columnSetup: DemoVariant[] = [true, false].map(enabled => ({
  id: enabled ? 'adjustable' : 'fixed',
  label: enabled ? 'Adjustable columns' : 'Fixed layout',
  hint: 'Try dragging a header or its right edge. Change headerHeight to add space above the rows.',
  code: `const grid = new Zengrid(mount, {
  rowCount: rows.length, colCount: 3,
  rowHeight: 38, colWidth: 140, headerHeight: ${enabled ? 44 : 36},
  enableColumnDrag: ${enabled}, enableColumnResize: ${enabled},
  columns: [
    { field: 'name', header: 'Owner', width: 180 },
    { field: 'role', header: 'Assignment' },
    { field: 'region', header: 'Office' }
  ]
})
grid.setData(rows.map(r => r.slice(0, 3)))`
}));

export const values: DemoVariant[] = [false, true].map(reverse => ({
  id: reverse ? 'reversed' : 'original', label: reverse ? 'Reverse values' : 'Original order',
  hint: 'Edit the two entries in a row. The first value appears in the first column.',
  code: `const data = [['Oslo', 'Lima'], ['Pune', 'Oslo'], ['Lima', 'Pune']]
const grid = new Zengrid(mount, {
  rowCount: data.length, colCount: 2, rowHeight: 40, colWidth: 170,
  columns: [
    { field: 'from', header: 'Origin' },
    { field: 'to', header: 'Destination' }
  ]
})
grid.setData(${reverse ? 'data.map(([a, b]) => [b, a])' : 'data'})`
}));

export const components: DemoVariant[] = ['USD', 'EUR'].map(unit => ({
  id: unit, label: unit,
  hint: 'Change currency or maximumFractionDigits to format the stored numbers.',
  code: `const money = new zg.NumberRenderer({
  style: 'currency', currency: '${unit}', maximumFractionDigits: 2
})
const grid = new Zengrid(mount, {
  rowCount: 3, colCount: 2, rowHeight: 40, colWidth: 160,
  columns: [
    { field: 'item', header: 'Part' },
    { field: 'price', header: 'Unit price', renderer: money, align: 'right' }
  ]
})
grid.setData([['Cable', 12.75], ['Plug', 3.5], ['Connector', 1.99]])`
}));

export const expressions: DemoVariant[] = [0, 10].map(discount => ({
  id: 'discount-' + discount, label: discount ? '10% discount' : 'Line total',
  hint: 'Edit units or price in the array, or change the discount rate in the formula.',
  code: `const data = [[3, 20], [7, 40], [2, 15]]
const discount = ${discount} / 100
const grid = new Zengrid(mount, {
  rowCount: data.length, rowHeight: 40,
  columns: [
    { field: 'units', header: 'Units', width: 110 },
    { field: 'price', header: 'Unit price', width: 130 },
    calculatedColumn({
      field: 'net', header: 'Net amount', width: 160,
      value: ({ getValue }) => getValue('units') * getValue('price') * (1 - discount)
    })
  ]
})
grid.setData(data)`
}));
