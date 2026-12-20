// Run against the locally built site with npm run preview -- --port 4337.
// The tests inspect purchase links without opening the payment provider.
import assert from "node:assert/strict";
import { test } from "node:test";
import { open } from "./browser.mjs";

async function checkRange(page) {
  const counts = await page.evaluate(() => {
    const cells = [...document.querySelectorAll("#customers .zg-cell[data-row]")];
    const box = document.querySelector("#customers .zg-scroll-container").getBoundingClientRect();
    const rows = new Set(cells.map(el => el.dataset.row));
    const visible = cells.filter(el => {
      const { top, bottom } = el.getBoundingClientRect();
      return top < box.bottom && bottom > box.top;
    }).map(el => Number(el.dataset.row) + 1);
    return [rows.size, Math.min(...visible), Math.max(...visible)];
  });
  const [count, start, end] = counts;
  assert.equal(await page.locator("#rendered").innerText(), String(count));
  assert.equal((await page.locator("#visible").innerText()).replaceAll(",", ""), start + "–" + end);
  assert.ok(count < 100);
}

for (const [width, height] of [[1440,900], [390,844]]) {
  test(`first viewport, measured jump and boundaries at ${width}px`, async t => {
    const page = await open(t, "/", width, height);
    const header = page.locator("#customers .zg-header-sortable").first();
    await header.waitFor();
    const box = await header.boundingBox();
    assert.ok(box.y + box.height < height);
    await page.waitForFunction(() => +document.querySelector("#rendered").textContent > 0);
    await checkRange(page);
    await page.click("#jump button");
    await page.waitForFunction(() => document.querySelector("#visible").textContent.startsWith("90,000"));
    await checkRange(page);
    await page.fill("#jump-input", "100001");
    await page.press("#jump-input", "Enter");
    assert.ok(await page.locator("#jump-input").evaluate(el => !el.validity.valid));
    await page.fill("#jump-input", "100,000");
    await page.press("#jump-input", "Enter");
    await page.waitForFunction(() => document.querySelector("#visible").textContent.endsWith("100,000"));
    await checkRange(page);
    await page.press("#row-scale", "Home");
    await page.waitForFunction(() => document.querySelector("#visible").textContent.startsWith("1–"));
    await checkRange(page);
    await page.click("#source");
    assert.match(await page.locator("#grid-source").innerText(), /new Zengrid/);
    await page.click("#source");
    assert.equal(await page.locator("#grid-source").isVisible(), false);
  });
}

test("sort a customer column and keep theme preference in docs", async t => {
  const page = await open(t, "/");
  await page.locator("#customers .zg-header-cell").getByText("Customer", {exact:true}).click();
  await page.waitForFunction(() => document.querySelector('#customers [data-row="0"][data-col="1"]')?.textContent.startsWith("Aiko"));
  await page.click("#theme-toggle");
  await page.goto("/getting-started/");
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
});

test("playground variants, run errors, reset and view switch", async t => {
  const page = await open(t, "/#features");
  await page.waitForSelector('[data-zg-status][data-state="ok"]');
  for (const button of await page.locator("[data-variant-btn]").all()) {
    await button.click();
    assert.equal(await button.getAttribute("aria-pressed"), "true");
    assert.equal(await page.locator("[data-zg-status]").getAttribute("data-state"), "ok");
  }
  await page.click('[data-view-btn="code"]');
  await page.locator(".cm-content").click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.type("const grid = ");
  await page.waitForSelector('[data-zg-status][data-state="err"]');
  await page.click("[data-zg-reset]");
  await page.click('[data-view-btn="demo"]');
  await page.waitForSelector(".zg-play__grid .zg-cell[data-row]");
  assert.equal(await page.locator("[data-zg-status]").getAttribute("data-state"), "ok");
});

test("mobile menu, comparison and reviewed checkout links", async t => {
  const page = await open(t, "/", 390, 844);
  await page.click("#nav-menu");
  await page.locator("#main-links").getByText("Pricing").click();
  await page.locator("#pricing").getByText("View Team").click();
  await page.waitForURL("**/buy/#team");
  assert.equal(await page.locator('article a[href^="https://buy.polar.sh/"]').count(), 2);
});

test("ruler, responsive range and column resizing", async t => {
  const page = await open(t, "/");
  await page.waitForSelector("#row-scale:enabled");
  await page.click("#row-scale");
  await page.waitForFunction(() => document.querySelector("#visible").textContent.startsWith("50,0"));
  await checkRange(page);
  await page.setViewportSize({width:390,height:844});
  await page.waitForFunction(() => document.querySelector("#customers .zg-header-cell").offsetWidth === 70);
  await checkRange(page);
  await page.setViewportSize({width:1440,height:900});
  await page.waitForFunction(() => document.querySelector("#customers .zg-header-cell").offsetWidth === 84);
  await checkRange(page);
});

test("feature comparison, tier filters and docs search", async t => {
  const page = await open(t, "/feature-matrix/");
  assert.equal(await page.locator('starlight-version-select, .zg-matrix select').count(), 0);
  const visible = page.locator('.zg-matrix__table tbody tr:visible');
  const total = await visible.count();
  assert.ok(total >= 96);
  await page.click('[data-matrix-filter="community"]');
  assert.ok(await visible.count() < total);
  assert.equal(await visible.filter({hasText:"Column Pinning"}).count(), 0);
  const find = page.getByRole("searchbox", {name:"Find a feature"});
  await find.fill("virtualization");
  assert.equal(await visible.count(), 1);
  await page.click('[data-matrix-filter="paid"]');
  await page.getByText("No matching guides.", {exact:false}).waitFor();
  await find.fill("pinning");
  await visible.getByText("Column Pinning").waitFor();
  await page.click("site-search button");
  await page.fill(".pagefind-ui__search-input", "row sorting");
  await page.waitForSelector('.pagefind-ui__result a[href*="row-sorting"]');
});

test("edit a customer and persist the value when the grid recycles rows", async t => {
  const page = await open(t, "/", 1440, 1150);
  const first = page.locator('#customers .zg-cell[data-row="0"][data-col="1"]');
  await first.dblclick();
  const editor = page.getByRole("textbox", {name:"Edit Customer"});
  assert.equal(await editor.getAttribute("data-row"), "0");
  await editor.fill("Alex Liu");
  await editor.press("Enter");
  assert.equal(await first.innerText(), "Alex Liu");
  await page.click("#jump button");
  await first.waitFor({state:"detached"});
  await page.press("#row-scale", "Home");
  assert.equal(await first.innerText(), "Alex Liu");
});

test("sample rows stay accessible if the grid module fails to load", async t => {
  const page = await open(t, "/");
  await page.route("**/_astro/navigate.*.js", route => route.abort());
  await page.reload();
  await page.waitForSelector("#customers", {state:"hidden"});
  await page.waitForSelector("#sample tbody tr");
  assert.equal(await page.locator("#sample tbody tr").count(), 8);
  assert.match(await page.locator("#grid-help").innerText(), /Reload/);
});
