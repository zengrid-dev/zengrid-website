import type { DemoVariant } from "./types";

function backend(total: number, loading?: string) {
  const canFail = !loading && total > 0;
  return `const records = rows.slice(0, ${total})
${canFail ? 'let failNext = false\n' : ''}const grid = new Zengrid(mount, {
  rowCount: records.length || 1, rowHeight: 38,
  dataMode: 'backend',
  columns: [
    { field: 'name', header: 'Name', width: 165 },
    { field: 'role', header: 'Role', width: 165 },
    { field: 'region', header: 'Region', width: 125 }
  ],${loading || ''}
  onDataRequest: async ({ startRow, endRow }) => {
    await new Promise(resolve => setTimeout(resolve, ${loading ? 900 : 550}))${canFail ? `
    if (failNext) {
      failNext = false
      throw new Error('Simulated request failure')
    }` : ''}
    return {
      data: records.slice(startRow, endRow),
      totalRows: records.length, startRow, endRow
    }
  }
})

function status() {
  const { status, totalRows, lastLoadedRange } = grid.getDataStatus()
  const range = totalRows && lastLoadedRange
    ? ' · rows ' + (lastLoadedRange.startRow + 1) + '–' + lastLoadedRange.endRow
    : ''
  report(status + ' · ' + totalRows + ' records' + range)
}

grid.on('loading:start', () => report('Loading…'))
// Read the settled request state after the loading event.
grid.on('loading:end', () => setTimeout(status, 0))
grid.render()`;
}

export const requestExamples: DemoVariant[] = [
  {
    id: "window", label: "On demand",
    hint: "Scroll to load a new window. Edit the delay or simulate a failed request.",
    code: backend(5000),
    controls: [
      { label: "Refresh", action: "grid.refreshData()" },
      { label: "Fail next request", action: "failNext = true; report('Next request will fail. Refresh to try it.')" },
      { label: "Check status", action: "status()" },
    ],
  },
  {
    id: "empty", label: "Empty result",
    hint: "Change the slice length from 0 to 20 to return matching records.",
    code: backend(0),
    controls: [{ label: "Refresh", action: "grid.refreshData()" }],
  },
];

export const loadingExamples: DemoVariant[] = ["Modern", "Simple", "Animated", "Skeleton", "Custom"]
  .map(label => {
    const id = label.toLowerCase();
    const template = id === "custom" ? `customTemplate(state) {
      const text = document.createElement('strong')
      text.textContent = state.message || 'Working…'
      text.style.padding = '1rem'
      return text
    }` : `template: '${id}'`;
    return {
      id, label,
      hint: "Edit the message or toggle showOverlay, then reload the records.",
      code: backend(400, `
  loading: {
    enabled: true,
    ${template},
    showOverlay: ${id !== "simple"},
    overlayOpacity: 0.35,
    position: 'center',
    message: 'Fetching directory…',
    minDisplayTime: 300
  },`),
      controls: [{ label: "Reload", action: "grid.refreshData()" }],
    };
  });
