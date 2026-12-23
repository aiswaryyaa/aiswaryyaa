// Checks the exported site in Chrome: accessibility, sideways scrolling, links,
// theme and keyboard use. Run `npm run build` first, then `npm run check`.
// To save screenshots as well: npm run check -- some/folder
import { createServer } from "node:http";
import { existsSync, statSync } from "node:fs";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { AxeBuilder } from "@axe-core/playwright";
import { chromium } from "playwright-core";

const base = "/aiswaryyaa";
const paths = ["/", "/journey/", "/work/", "/beyond-code/", "/travel-stories/", "/say-hello/", "/404.html"];
const widths = [320, 390, 834, 1440];
const themes = ["light", "dark"];
const screenshots = process.argv[2];
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".webp": "image/webp", ".woff2": "font/woff2", ".txt": "text/plain" };

const problems = [];
const expect = (ok, message) => ok || problems.push(message);

function fileFor(url) {
  const { pathname } = new URL(url, "http://localhost");
  if (!pathname.startsWith(base)) return null;
  let file = path.join("out", pathname.slice(base.length));
  if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, "index.html");
  return existsSync(file) ? file : null;
}

const server = createServer(async (request, response) => {
  const file = fileFor(request.url);
  // Like GitHub Pages, answer a wrong address with the "not found" page.
  const shown = file ?? path.join("out", "404.html");
  response.writeHead(file ? 200 : 404, { "content-type": types[path.extname(shown)] ?? "application/octet-stream" });
  response.end(await readFile(shown));
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
const site = `http://127.0.0.1:${server.address().port}${base}`;
const browser = await chromium.launch({ channel: "chrome" });
if (screenshots) await mkdir(screenshots, { recursive: true });

async function checkPage(pagePath, theme) {
  const context = await browser.newContext({ colorScheme: theme, reducedMotion: "reduce" });
  context.setDefaultTimeout(10_000);
  const page = await context.newPage();
  page.on("console", (message) => message.type() === "error" && problems.push(`${pagePath}: ${message.text()}`));
  page.on("pageerror", (error) => problems.push(`${pagePath}: ${error.message}`));
  page.on("response", (response) => expect(response.ok(), `${pagePath}: ${response.status()} for ${response.url()}`));
  await page.goto(site + pagePath, { waitUntil: "networkidle" });
  for (const width of widths) {
    const label = `${pagePath} ${theme} ${width}px`;
    await page.setViewportSize({ width, height: 900 });
    const extra = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(extra <= 0, `${label}: scrolls sideways by ${extra}px`);
    const small = await page.$$eval("header a:not(.skip-link), header button", (all) =>
      all.filter((e) => e.checkVisibility() && e.getBoundingClientRect().height < 44).map((e) => e.textContent));
    expect(small.length === 0, `${label}: under 44px tall: ${small}`);
    if (width === 390 || width === 1440) {
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      for (const v of violations) problems.push(`${label}: ${v.help} (${v.nodes.map((n) => n.target).join(", ")})`);
    }
    if (screenshots) {
      const name = pagePath.replaceAll("/", "") || "home";
      await page.screenshot({ path: path.join(screenshots, `${name}-${theme}-${width}.png`), fullPage: true });
    }
  }
  // Text at 200%, on a page as wide as a laptop's.
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.addStyleTag({ content: "html { font-size: 200% }" });
  const extra = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(extra <= 0, `${pagePath} ${theme}: scrolls sideways by ${extra}px with 200% text`);
  if (theme === "light") {
    const hrefs = await page.$$eval("a[href]", (all) => all.map((a) => a.href));
    for (const href of hrefs.filter((h) => h.startsWith(site))) expect(fileFor(href), `${pagePath}: dead link ${href}`);
  }
  await context.close();
}

async function checkControls() {
  const context = await browser.newContext({ colorScheme: "light" });
  context.setDefaultTimeout(10_000);
  const page = await context.newPage();
  const theme = () => page.evaluate(() => document.documentElement.dataset.theme);
  await page.goto(`${site}/`, { waitUntil: "networkidle" });

  await page.keyboard.press("Tab");
  expect(await page.evaluate(() => document.activeElement.className === "skip-link"), "The skip link is not first");
  await page.keyboard.press("Enter");
  expect(await page.evaluate(() => document.activeElement.id === "content"), "The skip link does not move focus to the content");

  await page.emulateMedia({ colorScheme: "dark" });
  await page.waitForTimeout(100);
  expect((await theme()) === "dark", "The theme does not follow the device");
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await page.reload();
  expect((await theme()) === "light", "The chosen theme is not remembered");

  await page.getByRole("navigation").getByRole("link", { name: "work" }).click();
  await page.waitForURL("**/work/");
  const current = page.locator("nav a[aria-current=page]");
  expect((await current.textContent()) === "work", "The menu does not mark the current page");
  expect((await page.locator(".page-turn").count()) === 1, "Moving between pages has no transition");
  await page.goBack();
  await page.waitForURL((url) => url.pathname === `${base}/`);
  expect((await page.locator("h1").textContent()).startsWith("hi!"), "The back button does not return to Home");
  await context.close();
}

// On phones the drawings on Home are the menu, so the header keeps only a way back to them.
async function checkPhoneHeader() {
  const context = await browser.newContext();
  context.setDefaultTimeout(10_000);
  const page = await context.newPage();
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    for (const pagePath of paths) {
      await page.goto(site + pagePath, { waitUntil: "networkidle" });
      const label = `${pagePath} ${width}px`;
      const links = await page.locator("nav").getByRole("link").allTextContents();
      const wanted = pagePath === "/" ? "" : "home";
      expect(links.join() === wanted, `${label}: the header menu shows "${links}" instead of "${wanted}"`);
      const { height } = await page.locator("header").boundingBox();
      expect(height <= 80, `${label}: the header takes more than one row (${height}px)`);
    }
  }
  await page.goto(`${site}/work/`, { waitUntil: "networkidle" });
  await page.locator("nav").getByRole("link", { name: "home" }).click();
  await page.waitForURL((url) => url.pathname === `${base}/`);
  await page.locator("main").getByRole("link", { name: "journey" }).click();
  await page.waitForURL("**/journey/");
  await context.close();
}

async function checkOldLinks() {
  const context = await browser.newContext();
  context.setDefaultTimeout(10_000);
  const page = await context.newPage();
  await page.goto(`${site}/travel-stories/removed-trip/`);
  // Without any trips, Travel stories itself leads Home.
  const hasTrips = (await readFile("out/index.html", "utf8")).includes(`href="${base}/travel-stories/"`);
  await page.waitForURL((url) => url.pathname === (hasTrips ? `${base}/travel-stories/` : `${base}/`));
  await page.getByRole("heading", { name: hasTrips ? "travel stories" : "hi!", level: 1 }).waitFor();
  await page.goto(`${site}/no-such-page/`, { waitUntil: "networkidle" });
  expect((await page.locator("h1").textContent()) === "wrong turn", "A wrong address does not show the not found page");
  await context.close();
}

const checks = [...paths.flatMap((p) => themes.map((theme) => checkPage(p, theme))), checkControls(), checkPhoneHeader(), checkOldLinks()];
for (const { reason } of await Promise.allSettled(checks)) if (reason) problems.push(reason.message);
await browser.close();
server.close();

if (problems.length) {
  console.error(`${problems.length} problems:\n${[...new Set(problems)].map((p) => `  - ${p}`).join("\n")}`);
  process.exit(1);
}
console.log(`All ${paths.length} pages passed.`);
