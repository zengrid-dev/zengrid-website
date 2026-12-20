import { generateRows, zenGridTheme } from '../../../config/demo-grid';
import { exampleOutput } from "./output";
import { loadDependencies } from "./dependencies";
import '../../../styles/zengrid.css';

import { enterpriseScope } from "./enterprise";
import type { DemoVariant } from "./types";
export type { DemoVariant, DemoControl } from "./types";
const PLAY_ROW_COUNT = 50_000;

const currentTheme = () =>
  document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';

async function mount(host: HTMLElement) {
  if (host.dataset.mounted) return;
  host.dataset.mounted = '1';

  const variants: DemoVariant[] = JSON.parse(host.dataset.variants ?? '[]');
  if (!variants.length) return;

  const editorEl = host.querySelector<HTMLElement>('[data-zg-editor]')!;
  let gridEl = host.querySelector<HTMLElement>('[data-zg-grid]')!;
  const emptyMount = gridEl.cloneNode(false);
  const statusEl = host.querySelector<HTMLElement>('[data-zg-status]')!;
  const hintEl = host.querySelector<HTMLElement>('[data-zg-hint]')!;
  const ctrlEl = host.querySelector<HTMLElement>('[data-zg-controls]')!;
  const runBtn = host.querySelector<HTMLButtonElement>('[data-zg-run]')!;
  const resetBtn = host.querySelector<HTMLButtonElement>('[data-zg-reset]')!;
  const viewBtns = host.querySelectorAll<HTMLButtonElement>('[data-view-btn]');
  const tabBtns = host.querySelectorAll<HTMLButtonElement>('[data-variant-btn]');

  const { EditorView, basicSetup, keymap, javascript, editorTheme, zg, Zengrid, chips, currency } =
    await loadDependencies(Boolean(host.dataset.enterprise));
  const helpers = host.dataset.enterprise ? await enterpriseScope(zg) : {};
  const rows = generateRows(PLAY_ROW_COUNT);
  let grid: any = null;
  let active = 0;
  const resetOutput = exampleOutput(host);
  let actions: (() => void)[] = [];

  const extraGrids: any[] = [];
  const mountGrid = (el: HTMLElement, options: unknown) => {
    const g = new Zengrid(el, options as any);
    extraGrids.push(g);
    return g;
  };
  const themeAll = () => {
    const theme = zenGridTheme(currentTheme());
    for (const g of extraGrids) { try { g.setTheme(theme); g.refresh(); } catch { /* gone */ } }
  };
  const destroyExtras = () => {
    for (const g of extraGrids) { try { g.destroy(); } catch { /* already gone */ } }
    extraGrids.length = 0;
  };

  const setStatus = (state: 'ok' | 'err', msg: string) => {
    statusEl.textContent = msg;
    statusEl.dataset.state = state;
    statusEl.hidden = false;
  };

  const run = () => {
    window.clearTimeout(debounce);
    const report = resetOutput();
    actions = [];
    if (grid) {
      try { grid.destroy(); } catch { /* already gone */ }
      grid = null;
    }
    destroyExtras();
    // Give each run a clean mount, including its inline styles and attributes.
    for (const el of host.querySelectorAll('.zg-row-group-panel')) el.remove();
    const nextMount = emptyMount.cloneNode(false) as HTMLElement;
    gridEl.replaceWith(nextMount);
    gridEl = nextMount;
    const code = view.state.doc.toString();
    try {
      const scope = { report, Zengrid, mount: gridEl, mountGrid, rows, currency, chips, zg, ...helpers };
      // Each control can use the snippet's local state, including saved snapshots.
      const controls = variants[active].controls?.map(c => `() => { ${c.action}\n}`) ?? [];
      const factory = new Function(...Object.keys(scope),
        `${code}\n;return [typeof grid !== 'undefined' ? grid : null, [${controls.join(',')}]];`
      );
      [grid, actions] = factory(...Object.values(scope));
      if (!grid || typeof grid.setTheme !== 'function') {
        throw new Error('Assign your grid to a `grid` variable.');
      }
      if (!variants[active].ownTheme) grid.setTheme(zenGridTheme(currentTheme()));
      grid.refresh();
      themeAll();
      const count = grid.getDataMode() === "backend" ? null : grid.getStore().get("rows.count");
      setStatus("ok", typeof count === "number" ? count.toLocaleString("en-US") + " rows" : "Running");
    } catch (err) {
      setStatus('err', err instanceof Error ? err.message : String(err));
    }
  };

  let debounce: number | undefined;
  const scheduleRun = () => {
    window.clearTimeout(debounce);
    debounce = window.setTimeout(run, 550);
  };

  const view = new EditorView({
    doc: variants[active].code,
    parent: editorEl,
    extensions: [
      basicSetup,
      javascript(),
      ...editorTheme,
      EditorView.lineWrapping,
      keymap.of([{ key: 'Mod-Enter', run: () => { run(); return true; } }]),
      EditorView.updateListener.of((u) => { if (u.docChanged) scheduleRun(); }),
    ],
  });

  const runControl = (act?: () => void) => {
    if (!grid || !act) return;
    try {
      act();
      grid.refresh();
    } catch (err) {
      setStatus('err', err instanceof Error ? err.message : String(err));
    }
  };

  const renderControls = () => {
    ctrlEl.replaceChildren();
    const controls = variants[active].controls ?? [];
    ctrlEl.hidden = controls.length === 0;
    for (const [i, c] of controls.entries()) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'zg-play__ctrl';
      b.textContent = c.label;
      b.addEventListener('click', () => runControl(actions[i]));
      ctrlEl.appendChild(b);
    }
  };

  const selectVariant = (i: number) => {
    active = i;
    tabBtns.forEach((b, idx) => b.setAttribute('aria-pressed', String(idx === i)));
    hintEl.textContent = variants[i].hint ?? '';
    hintEl.hidden = !variants[i].hint;
    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: variants[i].code } });
    renderControls();
    run();
  };
  tabBtns.forEach((b, idx) => b.addEventListener('click', () => selectVariant(idx)));

  const setView = (mode: string) => {
    host.dataset.view = mode;
    viewBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.viewBtn === mode)));
    if (mode === 'code' || mode === 'split') view.requestMeasure();
    if (mode === 'demo' || mode === 'split') requestAnimationFrame(() => grid?.refresh());
  };
  viewBtns.forEach((b) => b.addEventListener('click', () => setView(b.dataset.viewBtn!)));
  setView(host.dataset.view || 'split');

  runBtn.addEventListener('click', run);
  resetBtn.addEventListener('click', () => {
    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: variants[active].code } });
    run();
  });

  new MutationObserver(() => {
    if (grid && !variants[active].ownTheme) {
      grid.setTheme(zenGridTheme(currentTheme()));
      grid.refresh();
    }
    themeAll();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  selectVariant(active);
}

export function observePlaygrounds(selector: string) {
  const start = (host: HTMLElement) => mount(host).catch(error => {
    const status = host.querySelector<HTMLElement>('[data-zg-status]')!;
    status.hidden = false;
    status.dataset.state = 'err';
    status.textContent = 'Could not load the playground. Reload this page to retry.';
    console.error(error);
  });
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll<HTMLElement>(selector).forEach(start);
    return;
  }
  const observer = new IntersectionObserver(entries => {
    for (const { isIntersecting, target } of entries) {
      if (isIntersecting && target instanceof HTMLElement) {
        observer.unobserve(target);
        start(target);
      }
    }
  }, { rootMargin: '250px' });
  document.querySelectorAll(selector).forEach(host => observer.observe(host));
}
