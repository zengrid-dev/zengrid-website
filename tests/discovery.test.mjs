import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { open } from './browser.mjs';

async function guide(t, path, width) {
  const page = await open(t, path, width);
  const demo = page.locator('[data-zg-play-v]');
  await demo.scrollIntoViewIfNeeded();
  await demo.locator('[data-zg-status][data-state="ok"]').waitFor();
  const click = name => demo.getByRole('button', {name, exact:true}).click();
  const reports = text => demo.locator('[data-zg-output]').filter({hasText:text}).waitFor();
  const column = demo.locator('[data-zg-grid] .zg-cell[data-row][data-col="0"]');
  const expectRows = async expected => {
    await page.waitForFunction(({selector, expected}) => {
      const values = [...document.querySelectorAll(selector)].map(cell => cell.innerText).sort();
      return JSON.stringify(values) === JSON.stringify(expected);
    }, { selector: '[data-zg-play-v] [data-zg-grid] .zg-cell[data-row][data-col="0"]', expected: expected.sort() });
    assert.equal(await column.count(), expected.length);
  };
  return { page, demo, click, reports, expectRows };
}

test('Getting Started loads Community only and the archive stays reachable', async t => {
  const { page } = await guide(t, '/getting-started/');
  const resources = await page.evaluate(() => performance.getEntriesByType('resource').map(r => r.name));
  assert(!resources.some(url => url.includes('grid.esm.') || url.includes('grid-enterprise')));
  assert.equal(await page.locator('starlight-version-select').count(), 0);
  await page.getByText('archived setup guide').click();
  await page.waitForURL('**/1.3/getting-started/');
  assert.match(await page.title(), /1\.3/);
});

test('order review updates after each correction', async t => {
  const { page, click, reports, demo, expectRows } = await guide(t, '/#features');
  await click('Show errors');
  await expectRows(['PO-301','PO-303']);
  await click('All orders');
  await expectRows(['PO-301','PO-302','PO-303','PO-304']);
  for (const [row, message] of [[0,'Check PO-303'], [2,'All orders are valid']]) {
    await demo.locator(`.zg-cell[data-row="${row}"][data-col="2"]`).click();
    await page.keyboard.press('ControlOrMeta+a');
    await page.keyboard.type('8');
    await page.keyboard.press('Enter');
    await reports(message);
  }
  await click('Recheck');
  await reports('All orders are valid');
});

test('search all fields, a single column, or within in-stock items', async t => {
  const {click,expectRows} = await guide(t, '/features/filters/quick-filter/');
  await expectRows(['Blue cable','Adapter','Blue case']);
  await click('Product only');
  await expectRows(['Blue cable','Blue case']);
  await click('In stock');
  await expectRows(['Adapter','Blue case']);
  await click('Clear search');
  await expectRows(['Adapter','Blue case','Dock']);
  await click('Clear all filters');
  await expectRows(['Blue cable','Adapter','Blue case','Dock']);
});

test('the filter model restores a compound order query', async t => {
  const {click,expectRows,demo} = await guide(t, '/features/filters/api/');
  await click('Both filters');
  await expectRows(['102','104']);
  await click('Save filters');
  await demo.locator('[data-zg-controls]').getByText('Clear all',{exact:true}).click();
  await expectRows(['101','102','103','104','105']);
  await click('Restore');
  await expectRows(['102','104']);
});

test('CSV preview quotes a comma and respects the filtered view', async t => {
  const {demo,click,reports} = await guide(t, '/features/import-export/csv-export/',390);
  await click('Filtered rows');
  await click('Preview CSV');
  await reports('"Cable, 2 m"');
  assert.doesNotMatch(await demo.locator('[data-zg-output]').innerText(), /Lima/);
});

test('inspect the announced grid dimensions', async t => {
  const {click,reports} = await guide(t, '/features/interactivity/accessibility/');
  await click('Read attributes');
  await reports('Departures · rows 3');
});

test('Angular guide playground switches to pagination and commits an edit', async t => {
  const {page,demo,click,reports} = await guide(t,'/guides/angular-data-grid/');
  await click('Local pages');
  await demo.locator('.zg-cell[data-row="0"][data-col="2"]').dblclick();
  await demo.locator('input.zg-number-editor:focus').fill('24');
  await page.keyboard.press('Enter');
  await reports('Last quantity entered · 24');
});

test('mobile comparison and archived guide links', async t => {
  const page = await open(t, '/feature-matrix/', 360);
  await page.getByText('v1.3 archive').click();
  await page.waitForURL('**/1.3/feature-matrix/');
  await page.locator('.zg-matrix a[href="/1.3/features/column-pinning/"]').waitFor();
  assert.equal(await page.locator('.zg-matrix tbody tr').count(), 2);
});

test('million-row benchmark reaches the end and exports 60 raw samples', async t => {
  const page = await open(t, '/benchmarks/');
  await page.selectOption('#dataset','1000000');
  await page.click('#run-benchmark');
  await page.getByText(/Reached row 1,000,000/).waitFor({ timeout: 18000 });
  await page.locator('#benchmark-grid .zg-cell[data-row="999999"][data-col="0"]').waitFor();
  const download = page.waitForEvent('download');
  await page.click('#download');
  const [result] = JSON.parse(await readFile(await (await download).path(), 'utf8'));
  assert.equal(result.rowCount,1000000);
  assert.equal(result.frameIntervalsMs.length,60);
  assert.equal(result.p95FrameMs,result.frameIntervalsMs.sort((a,b) => a-b)[56]);
  assert.ok(result.cellsAtEnd > 0 && result.cellsAtEnd < 500);
});

test('benchmark results fit a narrow phone after the first run', async t => {
  const page = await open(t, '/benchmarks/', 360, 780);
  await page.selectOption('#dataset','10000');
  await page.click('#run-benchmark');
  await page.locator('#results tr').waitFor({ timeout: 18000 });
  assert.equal(await page.evaluate(() => document.body.scrollWidth), 360);
  assert.equal(await page.locator('#results td[data-label="Rows"]').innerText(),'10,000');
});
