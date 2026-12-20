import type { DemoControl, DemoVariant } from "./types";

const themeControls: DemoControl[] = [
  { label: "Light", action: "grid.setTheme('light')" },
  { label: "Dark", action: "grid.setTheme('dark')" },
  { label: "Bold headers", action: "grid.updateTheme({ typography: { header: { fontWeight: 800 } } })" },
];

function example(id: string, label: string, hint: string, theme: string, css = ""): DemoVariant {
  return {
    id, label, hint, ownTheme: true,
    controls: id === 'id' ? themeControls : undefined,
    code: `const grid = new Zengrid(mount, {
  theme: ${theme},
  legacyThemeAttribute: false,
  rowCount: 100, rowHeight: 42,
  columns: [
    { field: 'artist', header: 'Artist', width: 175 },
    { field: 'studio', header: 'Studio', width: 155 },
    { field: 'prints', header: 'Prints', width: 95, align: 'right' }
  ]
})
grid.setData(rows.slice(0, 100).map((r, i) => [r[0], r[2], 10 + i]))${css}`,
  };
}

export const themeExamples = [
  example("id", "Theme ID", "Change 'dark' to 'light' or use a button to change the running grid.", "'dark'"),
  example("object", "Theme object", "Try zg.darkTheme in place of the full light theme.", "zg.lightTheme"),
  example("header", "Header style", "Edit the header color, spacing or capitalization.", `{
    base: 'light',
    override: {
      typography: {
        header: {
          fontFamily: 'ui-monospace, monospace',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          color: '#2546a2'
        }
      },
      colors: { background: { secondary: '#dbe7ff' } }
    }
  }`),
  example("css", "CSS variables", "Select a cell and adjust the selection color.", "'light'", `
mount.style.setProperty('--zg-bg-primary', '#f2fbf5')
mount.style.setProperty('--zg-bg-selected', '#b6ebc4')
mount.style.setProperty('--zg-border-color', '#bedac7')`),
];
