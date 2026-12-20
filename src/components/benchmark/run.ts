import { Zengrid } from '@zengrid/core';
import '@zengrid/core/dist/styles.css';

const nextFrame = () => new Promise<number>(resolve => requestAnimationFrame(resolve));

export async function measure(mount: HTMLElement, count: number) {
  const start = performance.now();
  const records = Array.from({ length: count }, (_, i) => [
    i + 1, 'Part ' + (i % 250), (i * 31) % 127, (i * 17) % 300,
  ]);
  const prepared = performance.now();
  const grid = new Zengrid(mount, {
    rowCount: count, colCount: 4, rowHeight: 28, colWidth: 160, overscanRows: 4,
    columns: [
      { field: 'record', header: 'Record' },
      { field: 'item', header: 'Item', width: Math.max(195, mount.clientWidth - 480) },
      { field: 'onHand', header: 'On hand' },
      { field: 'ordered', header: 'Ordered' },
    ],
  });
  try {
    grid.setData(records);
    const loaded = performance.now();
    await nextFrame();
    await nextFrame();
    const rendered = performance.now();
    if (!mount.querySelector('.zg-cell[data-row="0"]')) throw new Error('First row missing');

    // Move by a constant number of rows at each step for every dataset size.
    const intervals: number[] = [];
    let last = await nextFrame();
    for (let step = 1; step <= 60; step++) {
      grid.scroll.toCell(step * 8, 0);
      const now = await nextFrame();
      intervals.push(now - last);
      last = now;
    }

    const jump = performance.now();
    grid.scroll.toCell(count - 1, 0);
    await nextFrame();
    await nextFrame();
    const cells = [...mount.querySelectorAll<HTMLElement>('.zg-cell[data-row][data-col]')];
    const reached = cells.some(cell => Number(cell.dataset.row) === count - 1 && cell.dataset.col === '0');
    if (!reached) throw new Error('The final row was unreachable. Try a smaller dataset.');
    const sorted = [...intervals].sort((a,b) => a - b);
    return {
      grid,
      result: {
        rowCount: count, width: mount.clientWidth, height: mount.clientHeight,
        viewportWidth: window.innerWidth, viewportHeight: window.innerHeight,
        prepareMs: prepared - start, mountMs: loaded - prepared, twoFramesMs: rendered - prepared,
        jumpAndCheckMs: performance.now() - jump, cellsAtEnd: cells.length,
        p95FrameMs: sorted[Math.ceil(intervals.length * 0.95) - 1], frameIntervalsMs: intervals,
      },
    };
  } catch (error) {
    grid.destroy();
    throw error;
  }
}
