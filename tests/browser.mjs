import assert from "node:assert/strict";
import { before, after } from "node:test";
import { chromium } from "playwright";

const baseURL = process.env.ZENGRID_PREVIEW_URL ?? "http://127.0.0.1:4337";
let browser;
before(async () => { browser = await chromium.launch(); });
after(async () => { await browser?.close(); });

export async function open(t, path, width = 1440, height = 900) {
  const page = await browser.newPage({ baseURL, viewport: { width, height } });
  const errors = [];
  page.setDefaultTimeout(6000);
  page.on("pageerror", e => errors.push(e.message));
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  const response = await page.goto(path);
  assert.equal(response.status(), 200);
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.evaluate(() => document.body.scrollWidth), width);
  return page;
}
