// Checks that nothing shifts and nothing lags, on a slow phone.
// Slow 4G and a 4x slower CPU. Every page is loaded and scrolled, then the main taps are timed.
//   bun run remote "bun tests/feel.ts"
import { chromium, type Page } from "playwright";

const BASE = process.env.BASE_URL ?? "http://100.64.0.9:4410";
const PAGES = ["/", "/evenementen", "/overons", "/contact", "/landgoed", "/nieuws"];

// Google calls under 0.1 good for shifts and under 200ms good for taps, on real phones.
// This runs on a 4x slower CPU and still aims well below both.
const MAX_SHIFT = 0.01;
const MAX_TAP = 150;
const MAX_FRAME = 50;

const observe = () => {
  const w = window as unknown as { shifts: { value: number; nodes: string[] }[]; taps: { name: string; duration: number }[]; frames: number[] };
  w.shifts = [];
  w.taps = [];
  w.frames = [];
  new PerformanceObserver((list) => {
    for (const e of list.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean; sources?: { node?: Node }[] })[]) {
      if (e.hadRecentInput) continue;
      w.shifts.push({ value: e.value, nodes: (e.sources ?? []).map((s) => (s.node instanceof Element ? `${s.node.tagName.toLowerCase()}.${s.node.className}`.slice(0, 60) : "text")) });
    }
  }).observe({ type: "layout-shift", buffered: true });
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) w.taps.push({ name: e.name, duration: e.duration });
  }).observe({ type: "event", buffered: true, durationThreshold: 16 } as PerformanceObserverInit);
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) w.frames.push(e.duration);
  }).observe({ type: "long-animation-frame", buffered: true });
};

async function slowPhone(page: Page) {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 200_000, uploadThroughput: 90_000 });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
}

const read = (page: Page) =>
  page.evaluate(() => {
    const w = window as unknown as { shifts: { value: number; nodes: string[] }[]; taps: { name: string; duration: number }[]; frames: number[] };
    const out = { shift: w.shifts.reduce((sum, s) => sum + s.value, 0), shifts: w.shifts, tap: Math.max(0, ...w.taps.map((t) => t.duration)), frame: Math.max(0, ...w.frames) };
    w.shifts = [];
    w.taps = [];
    w.frames = [];
    return out;
  });

async function scrollThrough(page: Page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 300) {
    await page.mouse.wheel(0, 300);
    await page.waitForTimeout(60);
  }
  await page.waitForTimeout(500);
}

let failed = 0;
function report(label: string, value: number, max: number, unit = "", extra = "") {
  const ok = value <= max;
  if (!ok) failed++;
  console.log(`${ok ? "pass" : "FAIL"}  ${label.padEnd(44)} ${value.toFixed(unit ? 0 : 4)}${unit}${extra ? `  ${extra}` : ""}`);
}

const browser = await chromium.launch({ executablePath: "/usr/bin/chromium" });

for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
  const phone = viewport.width < 800;
  const context = await browser.newContext({ viewport, hasTouch: phone, isMobile: phone });
  await context.addInitScript(observe);
  const page = await context.newPage();
  await slowPhone(page);

  for (const path of PAGES) {
    await page.goto(BASE + path, { waitUntil: "load", timeout: 120_000 });
    await page.waitForTimeout(1500);
    const start = await read(page);
    await scrollThrough(page);
    const r = await read(page);
    r.shift += start.shift;
    r.shifts.push(...start.shifts);
    const culprits = [...new Set(r.shifts.flatMap((s) => s.nodes))].slice(0, 3).join(", ");
    report(`${viewport.width} ${path} layout shift (load + scroll)`, r.shift, MAX_SHIFT, "", culprits);
    report(`${viewport.width} ${path} slowest frame while scrolling`, r.frame, MAX_FRAME, "ms");
    // The first style and layout of a long page. It happens before anyone can tap, and Lighthouse's TBT covers it.
    console.log(`info  ${`${viewport.width} ${path} slowest frame while loading`.padEnd(44)} ${start.frame.toFixed(0)}ms`);
  }

  if (phone) {
    await page.goto(BASE + "/", { waitUntil: "load" });
    await page.waitForTimeout(1500);
    await read(page);

    await page.getByRole("button", { name: "Menu", exact: true }).tap();
    await page.getByRole("navigation", { name: "Mobiel menu" }).waitFor();
    report("menu opens", (await read(page)).tap, MAX_TAP, "ms");

    // A link is a full page load, so time from tap to the next page's heading, on slow 4G.
    const tappedAt = Date.now();
    await page.getByRole("navigation", { name: "Mobiel menu" }).getByRole("link", { name: "Nieuws" }).tap();
    await page.waitForURL("**/nieuws");
    await page.getByRole("heading", { level: 1 }).waitFor();
    report("menu link shows the next page", Date.now() - tappedAt, 1500, "ms", "on slow 4G");

    await page.goto(BASE + "/contact", { waitUntil: "load" });
    await page.waitForTimeout(1500);
    await read(page);
    // The reason field is the phone's own picker now, so it opens outside the page, instantly.
    await page.locator("#reason").tap();
    report("form dropdown responds", (await read(page)).tap, MAX_TAP, "ms");

    await page.getByRole("link", { name: /Kaart openen/ }).tap();
    await page.locator("iframe[title*='Kaart']").waitFor();
    report("map opens", (await read(page)).tap, MAX_TAP, "ms");

    await page.goto(BASE + "/overons", { waitUntil: "load" });
    await page.waitForTimeout(1500);
    await read(page);
    await page.getByRole("link", { name: /Film afspelen/ }).tap();
    await page.locator("iframe[title*='Filmportret']").waitFor();
    report("film opens", (await read(page)).tap, MAX_TAP, "ms");
  }
  await context.close();
}

await browser.close();
console.log(failed ? `${failed} problems` : "no problems");
process.exit(failed ? 1 : 0);
