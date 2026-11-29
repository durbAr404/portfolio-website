import { expect, test } from "@playwright/test";

test("homepage terminal runs commands", async ({ page }) => {
  await page.goto("/");
  const input = page.getByLabel("Terminal command");
  await input.scrollIntoViewIfNeeded();
  const log = page.getByRole("log", { name: "Terminal output" });
  // `help` types itself once the terminal is in view
  await expect(log).toContainText("Available commands", { timeout: 5000 });

  await input.fill("skills");
  await input.press("Enter");
  await expect(log).toContainText("Backend & data");

  await input.fill("nope");
  await input.press("Enter");
  await expect(log).toContainText("command not found: nope");

  await input.fill("theme dark");
  await input.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await input.fill("clear");
  await input.press("Enter");
  await expect(log).not.toContainText("Backend & data");

  await input.fill("cd about");
  await input.press("Enter");
  await expect(page).toHaveURL(/\/about$/);
});

test("technical focus areas open and show evidence", async ({ page }) => {
  await page.goto("/technical-focus#backend");
  const area = page.locator("#backend");
  await expect(area.getByRole("button")).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await expect(
    area.getByRole("link", { name: "Policy DB Assistant" }),
  ).toBeVisible();

  const vision = page.locator("#computer-vision").getByRole("button");
  await expect(vision).toHaveAttribute("aria-expanded", "false");
  await vision.click();
  await expect(vision).toHaveAttribute("aria-expanded", "true");
});

test("case study screenshot carousel moves between slides", async ({
  page,
}) => {
  await page.goto("/projects/policy-db-assistant");
  const carousel = page.getByRole("region", { name: /screenshots$/ });
  // Screenshots are optional: when a case study has none, there's nothing to test.
  test.skip(
    (await carousel.count()) === 0,
    "No screenshots on this case study yet (gallery is empty).",
  );
  await carousel.scrollIntoViewIfNeeded();
  await expect(carousel).toContainText("01 /");
  await carousel.getByRole("button", { name: "Next screenshot" }).click();
  await expect(carousel).toContainText("02 /");
  await carousel.getByRole("button", { name: "Previous screenshot" }).click();
  await expect(carousel).toContainText("01 /");
});