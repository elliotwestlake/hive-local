// Loads the committed panel bundle in the screenshot harness (fake hass, sample data), once
// per scene in docs/screenshots/harness/shoot.sh, and fails if the panel throws, logs an
// error, renders nothing, or a scripted step (tab, click, room…) finds nothing to act on.
// It catches what tsc and the build can't: a panel that compiles but breaks when it runs,
// such as a React upgrade (#67).
import { readFileSync } from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

const repo = path.resolve(import.meta.dirname, "../..");
const harness = path.join(repo, "docs/screenshots/harness");
const ORIGIN = "http://harness.test";

const files: Record<string, [string, string]> = {
  "/harness.html": [path.join(harness, "harness.html"), "text/html"],
  "/harness.js": [path.join(harness, "harness.js"), "text/javascript"],
  "/icons.json": [path.join(harness, "icons.json"), "application/json"],
  "/hive-local-panel.js": [path.join(repo, "custom_components/hive_local/frontend/hive-local-panel.js"), "text/javascript"],
};

// `shot <name> <width>,<height> "<query>"`
const scenes = [...readFileSync(path.join(harness, "shoot.sh"), "utf8").matchAll(/^shot (\S+) (\d+),(\d+) "([^"]*)"/gm)].map(
  ([, name, width, height, query]) => ({ name, width: Number(width), height: Number(height), query }),
);

test("shoot.sh has scenes", () => {
  expect(scenes.length).toBeGreaterThan(10);
});

for (const scene of scenes) {
  test(scene.name, async ({ page }) => {
    const problems: string[] = [];
    page.on("pageerror", (e) => problems.push(`uncaught: ${e.message}`));
    page.on("console", (m) => {
      if (m.type() === "error" || (m.type() === "warning" && m.text().startsWith("missing icon"))) {
        problems.push(`console.${m.type()}: ${m.text()}`);
      }
    });
    await page.route("**/*", async (route) => {
      const url = new URL(route.request().url());
      const file = url.origin === ORIGIN ? files[url.pathname] : undefined;
      if (file) return route.fulfill({ body: readFileSync(file[0]), contentType: file[1] });
      // The harness's web font: not needed, and keeps the test offline.
      if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) return route.fulfill({ body: "", contentType: "text/css" });
      problems.push(`unexpected request: ${url.href}`);
      return route.abort();
    });

    await page.setViewportSize({ width: scene.width, height: scene.height });
    await page.goto(`${ORIGIN}/harness.html?${scene.query}`);
    // harness.js sets the title once every scripted step has run; an exception stops it short.
    await expect(page, problems.join("\n")).toHaveTitle("ready", { timeout: 30_000 });

    const misses = await page.evaluate(() => (window as unknown as { harnessMisses: string[] }).harnessMisses);
    for (const miss of misses) problems.push(`harness step found nothing to act on: ${miss}`);
    expect(problems, "problems while loading the scene").toEqual([]);

    // React unmounts the whole tree after an uncaught render error, leaving an empty panel.
    const text = await page.locator("hive-local-panel").evaluate((el) => el.shadowRoot?.textContent ?? "");
    expect(text.length, "the panel rendered almost nothing").toBeGreaterThan(100);
    await expect(page.getByRole("tab").first()).toBeVisible();
  });
}
