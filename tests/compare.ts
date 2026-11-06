// Puts the new site next to the live one. Run on clozet:
//   bun run remote "bun --bun tests/compare.ts [page ...]"
// Live captures are made once with --live and kept in tests/output/live.
import { mkdirSync } from "node:fs";
import { readFileSync, writeFileSync } from "node:fs";
import { chromium, type Page } from "playwright";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const NEW = process.env.BASE_URL ?? "http://100.64.0.9:4410";
const LIVE = "https://landgoedremmerstein.nl";
const OUT = new URL("./output", import.meta.url).pathname;
const PAGES = ["home", "evenementen", "overons", "contact", "landgoed", "nieuws"];
const WIDTHS = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
];

const args = process.argv.slice(2);
const live = args.includes("--live");
const names = args.filter((a) => !a.startsWith("--"));
const targets = names.length ? names : PAGES;

const path = (name: string) => `/${name === "home" ? "" : name}`;

async function capture(page: Page, url: string, height: number, file: string) {
  await page.goto(url, { waitUntil: "load", timeout: 300000 });
  await page.waitForTimeout(1200);
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += Math.round(height * 0.6)) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  await page.screenshot({ path: file, fullPage: true });
  return total;
}

function diffPercent(a: string, b: string) {
  const one = PNG.sync.read(readFileSync(a));
  const two = PNG.sync.read(readFileSync(b));
  const width = Math.min(one.width, two.width);
  const height = Math.min(one.height, two.height);
  const crop = (src: PNG) => {
    const out = new PNG({ width, height });
    PNG.bitblt(src, out, 0, 0, width, height, 0, 0);
    return out.data;
  };
  const changed = pixelmatch(crop(one), crop(two), null, width, height, { threshold: 0.2 });
  return { percent: (changed / (width * height)) * 100, heights: [one.height, two.height] };
}

const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", args: ["--no-sandbox", "--allow-file-access-from-files"] });
mkdirSync(`${OUT}/live`, { recursive: true });

for (const viewport of WIDTHS) {
  const context = await browser.newContext({ viewport });
  for (const name of targets) {
    const page = await context.newPage();
    const id = `${name}-${viewport.width}`;
    if (live) {
      await capture(page, `${LIVE}${path(name)}`, viewport.height, `${OUT}/live/${id}.png`);
    } else {
      await capture(page, `${NEW}${path(name)}`, viewport.height, `${OUT}/${id}.png`);
      const { percent, heights } = diffPercent(`${OUT}/live/${id}.png`, `${OUT}/${id}.png`);
      console.log(`${id.padEnd(20)} height live ${heights[0]} new ${heights[1]}  diff ${percent.toFixed(1)}%`);

      // Side by side, cut into screens that are easy to read.
      const scale = viewport.width === 1440 ? 0.5 : 1;
      const slice = 1000;
      const pages = Math.ceil((Math.max(...(heights as [number, number])) * scale) / slice);
      for (let i = 0; i < pages; i++) {
        const shown = viewport.width * scale;
        await page.setViewportSize({ width: shown * 2 + 12, height: slice });
        const frame = (file: string) =>
          `<div style="width:${shown}px;height:${slice}px;overflow:hidden"><img src="file://${file}" style="display:block;width:${shown}px;margin-top:-${i * slice}px"></div>`;
        writeFileSync(`${OUT}/sheet.html`, `<body style="margin:0;display:flex;gap:12px;background:#f0f">${frame(`${OUT}/live/${id}.png`)}${frame(`${OUT}/${id}.png`)}</body>`);
        await page.goto(`file://${OUT}/sheet.html`);
        await page.waitForTimeout(250);
        await page.screenshot({ path: `${OUT}/${id}.side${i}.png` });
      }
    }
    await page.close();
  }
  await context.close();
}
await browser.close();
