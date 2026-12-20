import assert from "node:assert/strict";
import { test } from "node:test";
import { open } from "./browser.mjs";

async function example(t, path, width) {
  const page = await open(t, path, width);
  const demo = page.locator("[data-zg-play-v]");
  await demo.scrollIntoViewIfNeeded();
  await demo.locator('[data-zg-status][data-state="ok"]').waitFor();
  const output = demo.locator("[data-zg-output]");
  const click = name => demo.getByRole("button", { name, exact: true }).click();
  const message = text => output.filter({ hasText: text }).waitFor();
  return { demo, click, message };
}

test("theme changes stay scoped to one run on mobile", async t => {
  const { demo, click } = await example(t, "/rendering/theming/", 390);
  const grid = demo.locator("[data-zg-grid]");
  const header = () => grid.evaluate(el => el.style.getPropertyValue("--zg-header-color"));
  assert.equal(await grid.getAttribute("data-zg-theme"), "dark");
  assert.equal(await grid.getAttribute("data-theme"), null);
  await click("Light");
  assert.equal(await grid.getAttribute("data-zg-theme"), "light");
  await click("Header style");
  assert.equal(await header(), "#2546a2");
  await click("Theme ID");
  assert.equal(await header(), "");
  assert.equal(await grid.getAttribute("data-zg-theme"), "dark");
});

test("backend request can fail, retry and return an empty dataset", async t => {
  const { demo, click, message } = await example(t, "/features/server-side/row-models/");
  await message("success · 5000 records");
  await click("Fail next request");
  await click("Refresh");
  await message("error");
  await click("Retry");
  await message("success");
  await click("Empty result");
  await message(/^empty · 0 records$/);
  await demo.getByText("No rows to display.").waitFor();
});

test("loading templates appear during a request and clear afterwards", async t => {
  const { demo, click, message } = await example(t, "/features/accessories/provided-overlays/");
  for (const template of ["Modern", "Simple", "Animated", "Skeleton", "Custom"]) {
    await click(template === "Modern" ? "Reload" : template);
    const loader = demo.locator(".zg-loading-active");
    await loader.waitFor();
    if (template !== "Custom") {
      assert.match(await loader.getAttribute("class"), new RegExp("zg-loading-" + template.toLowerCase()));
    }
    await message("success");
    await loader.waitFor({ state: "hidden" });
  }
});

test("snapshot controls restore the view and event handlers follow the new example", async t => {
  const { click, message } = await example(t, "/features/state-lifecycle/");
  await click("Save view");
  await click("Sort and filter");
  await message("Changed · Sort keys 1 · Filters 1");
  await click("Restore view");
  await message("Restored · Sort keys 0 · Filters 0");
  await click("Events");
  await click("Toggle sort");
  await message("Sort keys · 1");
});

test("the last row remains reachable with half a million records", async t => {
  const { demo, click, message } = await example(t, "/features/performance/scrolling-performance/");
  await click("500,000 rows");
  await click("Last row");
  await message(/–500000 · \d+ active cells/);
  await demo.locator('.zg-cell[data-row="499999"][data-col="0"]').waitFor();
});
