// Drives the interactive parts of the site. Run on clozet:
//   bun run remote "bun --bun tests/behaviour.ts"
import { chromium } from "playwright";

const BASE = process.env.BASE_URL ?? "http://100.64.0.9:4410";
const OUT = new URL("./output", import.meta.url).pathname;

const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required"] });
const results: [string, boolean, string?][] = [];
const check = (name: string, passed: boolean, note?: string) => results.push([name, passed, note]);

// Mobile menu
{
  const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true })).newPage();
  await page.goto(`${BASE}/`, { waitUntil: "load", timeout: 300000 });
  await page.waitForTimeout(800);
  const trigger = page.getByRole("button", { name: "Menu", exact: true });
  await trigger.click();
  await page.waitForTimeout(500);
  const links = page.getByRole("navigation", { name: "Mobiel menu" }).getByRole("link");
  check("menu opens with all links", (await links.count()) === 5);
  await page.screenshot({ path: `${OUT}/menu-open.png` });
  await page.keyboard.press("Escape");
  await page.waitForTimeout(450);
  check("Esc closes the menu", (await links.count()) === 0);
  await trigger.click();
  await page.waitForTimeout(400);
  await links.filter({ hasText: "Nieuws" }).click();
  await page.waitForURL("**/nieuws");
  await page.waitForTimeout(450);
  check("following a link goes there and closes the menu", (await links.count()) === 0);
  await page.getByRole("button", { name: "Menu", exact: true }).click();
  await page.waitForTimeout(400);
  // A finger tap on the toggle while the menu is open.
  await page.mouse.click(358, 32);
  await page.waitForTimeout(450);
  check("tapping the toggle closes the menu again", (await links.count()) === 0);
  await page.context().close();
}

// Contact form
{
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await page.goto(`${BASE}/contact`, { waitUntil: "load", timeout: 300000 });
  await page.waitForTimeout(800);
  await page.getByRole("button", { name: "Verstuur" }).click();
  await page.waitForTimeout(200);
  check("empty form shows four errors", (await page.locator('[id$="-error"]').count()) === 4);
  check("focus moves to the first bad field", await page.evaluate(() => document.activeElement?.id === "name"));
  await page.getByLabel("Naam").fill("Test Persoon");
  await page.getByLabel("Email").fill("niet-geldig");
  await page.getByRole("button", { name: "Verstuur" }).click();
  await page.waitForTimeout(200);
  check("bad email is rejected", await page.getByText("Vul een geldig e-mailadres in.").isVisible());
  await page.getByLabel("Email").fill("test@example.com");
  await page.locator("#reason").selectOption("Huwelijk");
  await page.getByLabel("Bericht").fill("Een testbericht");
  await page.screenshot({ path: `${OUT}/form-filled.png` });

  // The real endpoint mails the client, so the test answers in its place.
  let sent = new URLSearchParams();
  let answer = 500;
  await page.route("**/contact.php", async (route) => {
    sent = new URLSearchParams(route.request().postData() ?? "");
    await route.fulfill({ status: answer, headers: { "Access-Control-Allow-Origin": "*" }, body: "{}" });
  });
  await page.getByRole("button", { name: "Verstuur" }).click();
  await page.waitForTimeout(300);
  check("a failed send offers the email address", ((await page.getByRole("alert").textContent()) ?? "").includes("niet gelukt"));
  check("no false success message", (await page.getByText("Bedankt voor uw bericht").count()) === 0);
  await page.screenshot({ path: `${OUT}/form-failed.png` });
  answer = 200;
  await page.getByRole("button", { name: "Verstuur" }).click();
  await page.waitForTimeout(300);
  check("the form posts every field", sent.get("email") === "test@example.com" && sent.get("reason") === "Huwelijk" && sent.get("message") === "Een testbericht");
  check("a sent message thanks the visitor", await page.getByText("Bedankt voor uw bericht").isVisible());
  await page.screenshot({ path: `${OUT}/form-sent.png` });
  await page.context().close();
}

// Hero video
{
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await page.goto(`${BASE}/`, { waitUntil: "load", timeout: 300000 });
  await page.waitForTimeout(4000);
  const state = await page.evaluate(() => {
    const video = document.querySelector("video")!;
    return { src: video.currentSrc.split("/").pop(), paused: video.paused, time: video.currentTime, opacity: getComputedStyle(video).opacity };
  });
  check("hero video plays and fades in", !state.paused && state.time > 0 && state.opacity === "1", JSON.stringify(state));
  await page.evaluate(() => window.scrollTo(0, 2500));
  await page.waitForTimeout(600);
  check("video pauses off-screen", await page.evaluate(() => document.querySelector("video")!.paused));
  await page.context().close();
}

// Reduced motion
{
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" })).newPage();
  await page.goto(`${BASE}/`, { waitUntil: "load", timeout: 300000 });
  await page.waitForTimeout(1500);
  check("reduced motion keeps the video off", await page.evaluate(() => document.querySelector("video")!.currentTime === 0));
  await page.goto(`${BASE}/overons`, { waitUntil: "load", timeout: 300000 });
  await page.waitForTimeout(800);
  const opacity = await page.evaluate(() => getComputedStyle(document.querySelector("ol p")!).opacity);
  check("reduced motion shows the timeline finished", opacity === "1", `opacity ${opacity}`);
  await page.context().close();
}

// JavaScript off
{
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false })).newPage();
  await page.goto(`${BASE}/evenementen`, { waitUntil: "load", timeout: 300000 });
  await page.waitForTimeout(500);
  check("pages work without JavaScript", await page.getByRole("heading", { name: "Huwelijken", exact: true }).isVisible());
  await page.goto(`${BASE}/`, { waitUntil: "load", timeout: 300000 });
  await page.waitForTimeout(300);
  check("hero title shows without JavaScript", await page.getByRole("heading", { name: "Landgoed Remmerstein", exact: true }).isVisible());
  await page.context().close();
}

// Film
{
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  const vimeoBefore: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes("vimeo")) vimeoBefore.push(request.url());
  });
  await page.goto(`${BASE}/overons`, { waitUntil: "load", timeout: 300000 });
  await page.waitForTimeout(1500);
  check("Vimeo stays unloaded until the film is clicked", vimeoBefore.length === 0, vimeoBefore[0]);
  await page.getByRole("link", { name: /Film afspelen/ }).click();
  await page.waitForTimeout(2500);
  check("clicking loads the player", (await page.locator('iframe[src*="player.vimeo.com"]').count()) === 1);
  await page.screenshot({ path: `${OUT}/film-clicked.png` });
  await page.context().close();
}

// Client navigation and 404
{
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await page.goto(`${BASE}/`, { waitUntil: "load", timeout: 300000 });
  await page.waitForTimeout(800);
  await page.getByRole("navigation", { name: "Hoofdmenu" }).getByRole("link", { name: "Over ons" }).click();
  await page.waitForURL("**/overons");
  await page.waitForTimeout(600);
  check("page title updates on navigation", (await page.title()).startsWith("Geschiedenis"));
  const response = await page.goto(`${BASE}/bestaat-niet`, { waitUntil: "load", timeout: 300000 });
  await page.waitForTimeout(400);
  check("unknown pages show the 404", await page.getByText("De route even kwijt?").isVisible(), `status ${response?.status()}`);
  await page.screenshot({ path: `${OUT}/not-found.png` });
  await page.context().close();
}

await browser.close();
for (const [name, passed, note] of results) console.log(`${passed ? "pass" : "FAIL"}  ${name}${note ? `  (${note})` : ""}`);
process.exit(results.every(([, passed]) => passed) ? 0 : 1);
