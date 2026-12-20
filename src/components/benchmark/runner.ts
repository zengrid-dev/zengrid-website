import { measure } from './run';
import { zenGridTheme } from '../../config/demo-grid';

const run = document.querySelector<HTMLButtonElement>('#run-benchmark')!;
const size = document.querySelector<HTMLSelectElement>('#dataset')!;
const message = document.querySelector<HTMLOutputElement>('#progress')!;
const area = document.querySelector<HTMLElement>('#benchmark-grid')!;
const body = document.querySelector<HTMLTableSectionElement>('#results')!;
const save = document.querySelector<HTMLButtonElement>('#download')!;
const history: object[] = [];
let active: Awaited<ReturnType<typeof measure>>['grid'] | undefined;
function setTheme() {
  if (!active) return;
  active.setTheme(zenGridTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'));
  active.refresh();
}
new MutationObserver(setTheme).observe(document.documentElement, { attributeFilter: ['data-theme'] });

run.disabled = false;
run.onclick = async () => {
  size.disabled = run.disabled = true;
  let interrupted = false;
  const interrupt = () => { interrupted = true; };
  document.addEventListener('visibilitychange', interrupt);
  window.addEventListener('resize', interrupt);
  try {
    const count = Number(size.value);
    message.value = 'Running… Keep this tab visible.';
    active?.destroy();
    active = undefined;
    area.replaceChildren();
    const mount = document.createElement('div');
    mount.style.height = '100%';
    area.append(mount);
    await new Promise(resolve => setTimeout(resolve, 40));
    const { grid, result } = await measure(mount, count);
    active = grid;
    setTheme();
    if (interrupted) {
      message.value = 'Window changed. Repeat this run with the tab visible at a fixed size.';
      return;
    }
    history.push({
      timestamp: new Date().toISOString(), coreVersion: run.dataset.version,
      browser: navigator.userAgent, logicalCores: navigator.hardwareConcurrency,
      pixelRatio: window.devicePixelRatio, ...result
    });
    const headers = document.querySelectorAll('#runs th');
    const row = body.insertRow(0);
    const ms = (n: number) => n.toFixed(1) + ' ms';
    for (const text of [
      count.toLocaleString('en-US'), ms(result.prepareMs), ms(result.mountMs), ms(result.twoFramesMs),
      ms(result.p95FrameMs), ms(result.jumpAndCheckMs), String(result.cellsAtEnd)
    ]) {
      const cell = row.insertCell();
      cell.dataset.label = headers[cell.cellIndex].textContent ?? '';
      cell.textContent = text;
    }
    document.querySelector<HTMLElement>('#runs')!.hidden = false;
    message.value = 'Reached row ' + count.toLocaleString('en-US') + '. Run ' + history.length + ' complete.';
  } catch (error) {
    message.value = error instanceof Error ? error.message : 'Run failed. Try a smaller dataset.';
  } finally {
    document.removeEventListener('visibilitychange', interrupt);
    window.removeEventListener('resize', interrupt);
    size.disabled = run.disabled = false;
  }
};
save.onclick = () => {
  const file = new Blob([JSON.stringify(history, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file);
  a.download = 'zengrid-benchmark.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
