import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { studyGuides } from "../../src/lib/study-guides";

test.describe("study guides page", () => {
  test("is linked from home and listed in the sitemap", async ({ request }) => {
    const home = await (await request.get("/")).text();
    const sitemap = await (await request.get("/sitemap.xml")).text();
    const page = await (await request.get("/study-guides")).text();

    for (const guide of studyGuides) {
      expect(home).toContain(`href="/study-guides#${guide.id}"`);
      expect(page).toContain(`href="${guide.amazonHref}"`);
    }
    expect(sitemap).toContain("https://joesimo.com/study-guides");
    expect(page).toContain(
      '<link rel="canonical" href="https://joesimo.com/study-guides"/>',
    );
  });

  test("builds a plan by keyboard and prints only the plan", async ({ page }) => {
    test.setTimeout(180_000);
    await page.goto("/study-guides");
    const plan = page.locator(".study-plan");
    await expect(plan.locator("li")).toHaveCount(10);

    await page.getByRole("radio", { name: /EPA 608/ }).focus();
    await page.keyboard.press("Space");
    await page.getByRole("combobox").selectOption("20");
    await page.getByRole("checkbox", { name: "Type III" }).uncheck();
    await page.getByRole("checkbox", { name: "Revisit chapter 3" }).check();
    await expect(plan.locator("li")).toHaveCount(20);
    await expect(plan).toContainText("Revisit chapter 3");
    await expect(plan).not.toContainText("Type III");

    const results = await new AxeBuilder({ page }).analyze();
    expect(
      results.violations.filter((v) =>
        ["critical", "serious"].includes(v.impact ?? ""),
      ),
    ).toEqual([]);

    await page.emulateMedia({ media: "print" });
    await expect(plan.locator("ol")).toBeVisible();
    await expect(page.locator(".study-books")).toBeHidden();
    await expect(page.locator(".study-controls")).toBeHidden();
  });

  for (const language of ["en", "es"] as const) {
    test(`fits narrow and wide screens (${language})`, async ({ page }) => {
      test.setTimeout(180_000);
      await page.goto(`/study-guides?lang=${language}`);
      await expect(page.locator("#planner-title")).toHaveText(
        language === "es" ? "Plan de estudio" : "Study planner",
      );
      for (const textScale of ["100%", "200%"]) {
        await page.evaluate((size) => {
          document.documentElement.style.fontSize = size;
        }, textScale);
        for (const width of [320, 390, 768, 1440]) {
          await page.setViewportSize({ width, height: 900 });
          const clipped = await page.locator("main").evaluate((main) =>
            [...main.querySelectorAll<HTMLElement>("h1, h2, h3, p, a, li, label, legend, button")]
              .filter((el) => {
                const box = el.getBoundingClientRect();
                return box.width > 1 && (box.right > innerWidth + 1 || box.left < -1);
              })
              .map((el) => el.textContent),
          );
          expect.soft(clipped, `${width}px ${textScale}`).toEqual([]);
        }
      }
    });
  }
});

test.describe("study guides without scripts", () => {
  test.use({ javaScriptEnabled: false });

  test("keeps the text, sample plan and Amazon links", async ({ page }) => {
    await page.goto("/study-guides");
    await expect(page.locator(".study-buy")).toHaveCount(2);
    await expect(page.locator(".study-plan li")).toHaveCount(10);
    await expect(page.getByRole("button", { name: "Print this plan" })).toBeDisabled();
  });
});
