import type { DemoVariant } from "./types";

function definitions(wide: boolean): DemoVariant {
  return {
    id: wide ? "sales" : "directory",
    label: wide ? "Sales report" : "Directory",
    hint: wide ? "Change the alignment of Revenue or give Status a different width."
      : "Edit colWidth. Full name has its own width, while Job title and Office use the array.",
    code: `const grid = new Zengrid(mount, {
  rowCount: rows.length,
  rowHeight: 42,
  colWidth: [130, 180, 125],
  columns: [
    { field: 'name', header: 'Full name', width: ${wide ? 230 : 175}, sortable: true },
    ${wide ? `{ field: 'revenue', header: 'Revenue', width: 145,
      renderer: currency, align: 'right', sortable: true },
    { field: 'status', header: 'Status', width: 135, renderer: chips }` :
    `{ field: 'role', header: 'Job title' },
    { field: 'region', header: 'Office', align: 'center' }`}
  ]
})
grid.setData(rows.map(r => ${wide ? "[r[0], r[3], r[5]]" : "r.slice(0, 3)"}))`,
  };
}

function headers(styled: boolean): DemoVariant {
  return {
    id: styled ? "styled" : "plain",
    label: styled ? "Styled headers" : "Text headers",
    hint: styled ? "Hover over Employee for its tooltip. Edit the header style and height." : "Rename a header or make Role sortable.",
    code: `const grid = new Zengrid(mount, {
  rowCount: rows.length,
  rowHeight: 38,
  headerHeight: ${styled ? 58 : 40},
  columns: [
    { field: 'name', width: 200, sortable: true,
      header: ${styled ? `{
        text: 'Employee', type: 'sortable',
        tooltip: { content: 'Employee full name', position: 'top' },
        style: { color: 'var(--accent)', fontWeight: '650' }
      }` : "'Employee'"} },
    { field: 'role', header: 'Role', width: 170 },
    { field: 'region', header: 'Region', width: 125 }
  ]
})
grid.setData(rows)`,
  };
}

function moving(locked: boolean): DemoVariant {
  return {
    id: locked ? "fixed" : "all",
    label: locked ? "Lock Name" : "Move any column",
    hint: "Drag a header horizontally. Try changing dragThreshold or turning off the preview with showGhost.",
    code: `const grid = new Zengrid(mount, {
  rowCount: rows.length,
  rowHeight: 38,
  enableColumnDrag: true,
  columnDrag: {
    dragThreshold: 5, showGhost: true,
    showDropIndicator: true, showAdjacentHighlights: true,
    enableTouch: true, touchLongPressDuration: 500,
    enableKeyboard: true
  },
  columns: [
    { field: 'name', header: 'Name', width: 165, reorderable: ${!locked} },
    { field: 'role', header: 'Role', width: 155 },
    { field: 'region', header: 'Region', width: 125 },
    { field: 'revenue', header: 'Revenue', width: 140, renderer: currency }
  ]
})
grid.setData(rows)`,
  };
}

function renderers(meter: boolean): DemoVariant {
  return {
    id: meter ? "meter" : "text",
    label: meter ? "Revenue meter" : "Formatted text",
    hint: meter ? "Change the maximum to adjust the meter’s scale." : "Edit the format in update() and scroll to see recycled cells.",
    code: `const sales = {
  render(el, params) { this.update(el, params) },
  update(el, { value }) {
    ${meter ? `const bar = document.createElement('meter')
    bar.max = 270000
    bar.value = value
    bar.title = '$' + value.toLocaleString()
    bar.setAttribute('aria-label', 'Revenue')
    el.replaceChildren(bar)` : "el.textContent = '$' + (value / 1000).toFixed(1) + 'k'"}
  },
  destroy(el) { el.replaceChildren() }
}
const grid = new Zengrid(mount, {
  rowCount: rows.length, rowHeight: 42,
  columns: [
    { field: 'name', header: 'Rep', width: 220 },
    { field: 'revenue', header: 'Revenue', width: 220, renderer: sales }
  ]
})
grid.setData(rows.map(r => [r[0], r[3]]))`,
  };
}

export const columns = {
  definitions: [definitions(false), definitions(true)],
  headers: [headers(true), headers(false)],
  moving: [moving(false), moving(true)],
  renderers: [renderers(true), renderers(false)],
};
