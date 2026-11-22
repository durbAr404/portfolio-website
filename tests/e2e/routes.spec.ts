import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/about",
  "/technical-focus",
  "/experience",
  "/projects",
  "/projects/policy-db-assistant",
  "/projects/phoneme-activity-builder",
  "/projects/portfolio-platform",
  "/projects/video-object-detection-tracking",
  "/contact",
];

for (const route of routes) {
  test.describe(`route ${route}`, () => {
    test("renders with one h1, metadata and no console errors", async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on(
        "console",
        (msg) => msg.type() === "error" && errors.push(msg.text()),
      );
      page.on("pageerror", (err) => errors.push(err.message));

      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/Sudipta Biswas Durbar/);
      expect(
        await page.locator('meta[name="description"]').getAttribute("content"),
      ).toBeTruthy();
      expect(
        await page.locator('link[rel="canonical"]').getAttribute("href"),
      ).toBeTruthy();

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, "no horizontal scrolling").toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });

    for (const theme of ["light", "dark"] as const) {
      test(`has no serious accessibility violations (${theme})`, async ({
        page,
      }) => {
        await page.addInitScript(
          (t) => localStorage.setItem("theme", t),
          theme,
        );
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.goto(route);
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();
        const serious = results.violations.filter(
          (v) => v.impact === "serious" || v.impact === "critical",
        );
        expect(
          serious.map(
            (v) =>
              `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
          ),
        ).toEqual([]);
      });
    }
  });
}

test("unknown routes return the 404 page", async ({ page }) => {
  const response = await page.goto("/this-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "doesn't exist",
  );
});

test("sitemap, robots and icons are served", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).toContain("/projects/policy-db-assistant");
  expect((await request.get("/robots.txt")).ok()).toBe(true);
  expect((await request.get("/icon.svg")).ok()).toBe(true);
  expect((await request.get("/apple-icon")).ok()).toBe(true);
  expect((await request.get("/opengraph-image")).ok()).toBe(true);
});
