import { customerGrid, rowHeight, widths } from "./grid";
import { DEMO_ROW_COUNT, zenGridTheme } from "../../config/demo-grid";

const number = new Intl.NumberFormat("en-US");

export function navigate(container: HTMLElement) {
  const scale = document.querySelector<HTMLInputElement>("#row-scale")!;
  const jump = document.querySelector<HTMLFormElement>("#jump")!;
  const input = jump.querySelector("input")!;
  const rendered = document.querySelector<HTMLElement>("#rendered")!;
  const visible = document.querySelector<HTMLElement>("#visible")!;
  const message = document.querySelector<HTMLElement>("#jump-message")!;

  let frame = 0;
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(measure);
  };
  const grid = customerGrid(container, schedule);
  const viewport = grid.scroll.getElement()!;

  let width = container.clientWidth;
  function measure() {
    frame = 0;
    if (container.clientWidth !== width) {
      width = container.clientWidth;
      widths(width).forEach((size, i) => grid.columns.resize(i, size));
    }
    const { top } = grid.scroll.getPosition();
    const first = Math.floor(top / rowHeight) + 1;
    const last = Math.min(DEMO_ROW_COUNT, Math.ceil((top + viewport.clientHeight) / rowHeight));
    visible.textContent = number.format(first) + "–" + number.format(last);
    // ZenGrid's range is half-open and includes overscan on both sides.
    const range = grid.scroll.getVisibleRange();
    if (range) rendered.textContent = String(range.endRow - range.startRow);
    scale.valueAsNumber = first;
    scale.parentElement!.style.setProperty("--location", (first - 1) / (DEMO_ROW_COUNT - 1) * 100 + "%");
  }

  scale.disabled = false;
  scale.oninput = () => grid.scroll.toCell(scale.valueAsNumber - 1, 0);
  jump.querySelector("button")!.disabled = false;
  input.disabled = false;
  input.onfocus = () => input.select();
  input.oninput = () => input.setCustomValidity("");
  jump.onsubmit = e => {
    e.preventDefault();
    const raw = input.value.trim();
    const row = Number(raw.replaceAll(",", ""));
    if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(raw) || row < 1 || row > DEMO_ROW_COUNT) {
      input.setCustomValidity(`Enter a row from 1 to ${number.format(DEMO_ROW_COUNT)}.`);
      input.reportValidity();
      return;
    }
    grid.scroll.toCell(row - 1, 0);
    input.value = number.format(row);
    message.textContent = "Showing row " + input.value;
  };

  // Subscribe to the grid's committed dimensions. The resize plugin (phase
  // 120) updates these after layout, which can change the buffered row count.
  const store = grid.getStore();
  store.effect("demo:resize", () => {
    store.get("viewport.width");
    store.get("viewport.height");
    schedule();
  }, "demo", 121);
  new MutationObserver(() => {
    grid.setTheme(zenGridTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light"));
    grid.refresh();
    schedule();
  }).observe(document.documentElement, {attributes:true, attributeFilter:["data-theme"]});
  schedule();
}
