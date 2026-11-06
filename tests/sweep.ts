// Checks every page across the whole width range. Run on clozet against a production build:
//   bun run remote "BASE_URL=http://100.64.0.9:4411 bun --bun tests/sweep.ts"
import { chromium } from "playwright";

const BASE = process.env.BASE_URL ?? "http://100.64.0.9:4410";
const PAGES = ["/", "/evenementen", "/overons", "/contact", "/landgoed", "/nieuws", "/deze-pagina-bestaat-niet"];
const WIDTHS = [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920, 2560];
const THIRD_PARTY = /maps\.google|google\.com|gstatic|googleapis|vimeo/;

const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", args: ["--no-sandbox"] });
let problems = 0;
const report = (where: string, issue: string) => {
  problems++;
  console.log(`  ${where}: ${issue}`);
};

for (const width of WIDTHS) {
  const context = await browser.newContext({ viewport: { width, height: 900 } });
  for (const path of PAGES) {
    const page = await context.newPage();
    const where = `${path} @${width}`;
    page.on("console", (message) => {
      if (message.type() === "error" && !THIRD_PARTY.test(message.text()) && !path.startsWith("/deze")) {
        report(where, `console: ${message.text().slice(0, 140)}`);
      }
    });
    page.on("pageerror", (error) => report(where, `exception: ${String(error).slice(0, 140)}`));
    page.on("response", (response) => {
      const url = response.url();
      if (response.status() >= 400 && !THIRD_PARTY.test(url) && !url.endsWith(path)) {
        report(where, `${response.status()} ${url.slice(0, 100)}`);
      }
    });

    await page.goto(`${BASE}${path}`, { waitUntil: "load", timeout: 300000 });
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 40));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(250);

    const issues = await page.evaluate(() => {
      const found: string[] = [];
      const root = document.documentElement;
      if (root.scrollWidth > root.clientWidth) found.push(`page scrolls sideways by ${root.scrollWidth - root.clientWidth}px`);

      for (const element of document.querySelectorAll<HTMLElement>("main *, footer *, header *")) {
        const box = element.getBoundingClientRect();
        if (!box.width || !box.height || getComputedStyle(element).visibility === "hidden") continue;
        if (element.classList.contains("sr-only")) continue;
        if (element.tagName === "IMG") {
          const image = element as HTMLImageElement;
          if (image.complete && !image.naturalWidth) found.push(`broken image ${image.currentSrc.slice(-50)}`);
          if (!image.hasAttribute("alt")) found.push(`missing alt ${image.currentSrc.slice(-50)}`);
          continue;
        }
        const hasText = [...element.childNodes].some((node) => node.nodeType === 3 && node.textContent?.trim());
        if (!hasText) continue;
        if (box.right > root.clientWidth + 1 || box.left < -1) found.push(`text leaves the screen: "${element.textContent?.trim().slice(0, 40)}"`);
        if (element.scrollWidth > element.clientWidth + 1 && getComputedStyle(element).display !== "inline") {
          found.push(`text clipped: "${element.textContent?.trim().slice(0, 40)}" ${element.scrollWidth}>${element.clientWidth}`);
        }
      }
      return [...new Set(found)];
    });
    issues.forEach((issue) => report(where, issue));
    await page.close();
  }
  await context.close();
  console.log(`${width}px done`);
}

await browser.close();
console.log(problems ? `${problems} problems` : "no problems");
process.exit(problems ? 1 : 0);
