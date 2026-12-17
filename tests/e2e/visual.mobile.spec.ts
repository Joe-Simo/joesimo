import { expect, type Page, test } from "@playwright/test";

import {
  blockHeavyMedia,
  collectConsoleProblems,
  expectPageHealthy,
  installStableVisualStyles,
  setTheme,
} from "./helpers";

async function prepareVisualPage(
  page: Page,
  theme: "dark" | "light",
) {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await setTheme(page, theme);
  await installStableVisualStyles(page);
}

test.describe("mobile visual regression", () => {
  test("mobile home first viewport stays composed", async ({ page }) => {
    const problems = collectConsoleProblems(page);

    await blockHeavyMedia(page);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await setTheme(page, "light");
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await prepareVisualPage(page, "light");
    await expectPageHealthy(page, problems);

    await expect(page).toHaveScreenshot("home-mobile-light.png", {
      maxDiffPixelRatio: 0.02,
    });
  });

  test("mobile work index stays composed", async ({ page }) => {
    const problems = collectConsoleProblems(page);

    await blockHeavyMedia(page);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await setTheme(page, "dark");
    await page.goto("/#work", { waitUntil: "domcontentloaded" });
    await prepareVisualPage(page, "dark");
    await page.locator("#work").scrollIntoViewIfNeeded();
    await expectPageHealthy(page, problems);
    await expect(
      page.locator("#work").getByRole("heading", { name: "love-presentation" }),
    ).toBeVisible();
    const productBlock = page.locator("#work .joe-product-block");

    await productBlock.scrollIntoViewIfNeeded();
    await expect(
      productBlock.getByRole("heading", { name: "Official product links" }),
    ).toBeVisible();
    // The grid is taller than one screen. Keep the sticky navigation out of the product-only capture.
    await page.locator(".site-header").evaluate((header) => { header.style.position = "static"; });
    await expect(productBlock).toHaveScreenshot("work-mobile-dark.png", {
      maxDiffPixelRatio: 0.02,
    });
  });
});
