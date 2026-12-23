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
    test(`names each paperback link and follows the chosen guide (${language})`, async ({
      page,
    }) => {
      test.setTimeout(180_000);
      await page.goto(`/study-guides?lang=${language}`);
      await expect(page.locator("#planner-title")).toHaveText(
        language === "es" ? "Plan de estudio" : "Study planner",
      );
      const link = page.locator(".study-plan-paperback");
      const [ham, epa] = studyGuides;

      for (const guide of studyGuides) {
        // The browser may put a space before the screen-reader-only title.
        const name = new RegExp(`^${guide.paperback[language]} ?: ${guide.title}$`);
        const card = page.locator(`article#${guide.id} .study-buy`);
        await expect(card).toHaveAccessibleName(name);
        await expect(card).toHaveAttribute("href", guide.amazonHref);
      }
      await expect(page.locator("article#ham .study-edition")).toHaveText(
        ham.edition![language],
      );
      await expect(page.locator("article#epa .study-edition")).toHaveCount(0);
      await expect(page.locator("#epa-notice")).toBeVisible();
      await expect(page.locator("article#ham .study-notice")).toHaveCount(0);

      // Both directions: Ham, then EPA, then Ham again.
      for (const guide of [ham, epa, ham]) {
        await page.getByRole("radio", { name: guide.title }).check();
        await expect(link).toHaveAttribute("href", guide.amazonHref);
        await expect(link).toHaveAccessibleName(
          new RegExp(`^${guide.paperback[language]} ?: ${guide.title}$`),
        );
      }
      await page.getByRole("button", { name: /print|imprimir/i }).focus();
      await page.keyboard.press("Tab");
      await expect(link).toBeFocused();

      await page.emulateMedia({ media: "print" });
      await expect(link).toBeHidden();
      await expect(page.locator(".study-plan ol")).toBeVisible();
    });

    test(`prints the exam version note and writing space (${language})`, async ({
      page,
    }) => {
      await page.goto(`/study-guides?lang=${language}`);
      await expect(page.locator("#planner-title")).toHaveText(
        language === "es" ? "Plan de estudio" : "Study planner",
      );
      const [ham, epa] = studyGuides;
      const note = page.locator(".study-plan-note");
      const records = page.locator(".study-plan-record");

      for (const guide of [ham, epa, ham]) {
        await page.emulateMedia({ media: "screen" });
        await page.getByRole("radio", { name: guide.title }).check();
        await expect(page.locator(".study-plan li")).toHaveCount(10);
        await expect(records.first()).toBeHidden();
        await expect(note).toHaveCount(guide.planNote ? 1 : 0);

        await page.emulateMedia({ media: "print" });
        if (guide.planNote) {
          await expect(note).toBeVisible();
          await expect(note).toHaveText(guide.planNote[language]);
          await expect(page.locator(".study-plan-note + ol")).toBeVisible();
        }
        // Only sessions with a practice exam get a line to write on.
        const exams = page
          .locator(".study-plan li")
          .filter({ hasText: language === "es" ? "Examen de práctica" : "Practice exam" });
        await expect(records).toHaveCount(await exams.count());
        for (const record of await records.all()) {
          await expect(record).toBeVisible();
        }
      }
    });
  }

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
    await expect(page.locator(".study-plan-paperback")).toHaveAttribute(
      "href",
      studyGuides[0].amazonHref,
    );
    await expect(page.locator(".study-plan li")).toHaveCount(10);
    await expect(page.getByRole("button", { name: "Print this plan" })).toBeDisabled();
  });
});
