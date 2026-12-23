import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { studyGuides } from "../../src/lib/study-guides";

import { setTheme } from "./helpers";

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

  test("is linked from the footer in both languages", async ({ page }) => {
    for (const path of ["/", "/work", "/blog"]) {
      for (const [language, name] of [
        ["en", "Study guides"],
        ["es", "Guías de estudio"],
      ]) {
        await page.goto(`${path}?lang=${language}`);
        await expect(
          page.locator("footer").getByRole("link", { exact: true, name }),
        ).toHaveAttribute("href", "/study-guides");
      }
    }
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

test("prints the plan in black from the dark theme", async ({ page }) => {
  await setTheme(page, "dark");
  await page.goto("/study-guides");
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.getByRole("radio", { name: studyGuides[1].title }).check();
  await page.emulateMedia({ media: "print" });
  for (const part of ["h3", ".study-plan-note", "li strong", "li span", ".study-plan-record"]) {
    await expect(page.locator(`.study-plan ${part}`).first()).toHaveCSS(
      "color",
      "rgb(0, 0, 0)",
    );
  }
});

test.describe("ham question lookup", () => {
  for (const language of ["en", "es"] as const) {
    test(`finds several chapters by keyboard and explains mistakes (${language})`, async ({
      page,
    }) => {
      test.setTimeout(180_000);
      const es = language === "es";
      await page.goto(`/study-guides?lang=${language}`);
      const input = page.getByRole("textbox", {
        name: es ? "ID de la pregunta" : "Question ID",
      });
      const button = page.getByRole("button", {
        name: es ? "Buscar capítulo" : "Find chapter",
      });
      const status = page.locator("#lookup-result");
      await expect(status).toHaveRole("status");
      await expect(input).toBeEnabled();
      await expect(input).toHaveAccessibleDescription(
        es ? "Por ejemplo, T1A05" : "For example, T1A05",
      );
      await expect(page.locator(".study-lookup")).toContainText(studyGuides[0].title);
      await expect(status).toBeEmpty();

      const url = page.url();
      const stored = () =>
        page.evaluate(() => JSON.stringify([{ ...localStorage }, { ...sessionStorage }, document.cookie]));
      const before = await stored();
      const requests: string[] = [];
      page.on("request", (request) => requests.push(request.url()));

      // Enter leaves the ID selected, so the next one can be typed straight away.
      await input.focus();
      for (const [typed, id, chapter] of [
        ["T5C05", "T5C05", 9],
        ["t5c-06", "T5C06", 1],
        [" T1A 05 ", "T1A05", 3],
        ["T0C13", "T0C13", 16],
      ] as const) {
        await page.keyboard.type(typed);
        await page.keyboard.press("Enter");
        await expect(status).toContainText(
          `${id}: ${es ? "Capítulo" : "Chapter"} ${chapter}`,
        );
        await expect(status).toContainText("230–239");
        await expect(input).toBeFocused();
        await expect(input).not.toHaveAttribute("aria-invalid");
      }

      for (const [typed, expected] of [
        ["T5B14", es ? "T5B14 no está en el banco" : "T5B14 is not in the"],
        ["T1A01 T1A02", es ? "un solo ID completo" : "one full ID"],
        ["<b>T1A01</b>", es ? "un solo ID completo" : "one full ID"],
      ]) {
        await page.keyboard.type(typed);
        await page.keyboard.press("Enter");
        await expect(status).toContainText(expected);
        await expect(input).toHaveAttribute("aria-invalid", "true");
        await expect(input).toHaveAccessibleDescription(new RegExp(expected));
        await expect(page.locator(".study-lookup-mark")).toHaveCount(0);
      }
      await expect(status.locator("b")).toHaveCount(0);

      const results = await new AxeBuilder({ page }).include(".study-lookup").analyze();
      expect(results.violations).toEqual([]);

      await page.keyboard.type("T9B12");
      await expect(input).not.toHaveAttribute("aria-invalid");
      await page.keyboard.press("Tab");
      await expect(button).toBeFocused();
      await page.keyboard.press("Space");
      await expect(status).toContainText("T9B12");
      await expect(button).toBeFocused();
      // Coming back to the field selects the old ID.
      await input.click();
      await page.keyboard.type("T2C01");
      await button.click();
      await expect(status).toContainText(`T2C01: ${es ? "Capítulo" : "Chapter"} 8`);

      expect(requests).toEqual([]);
      expect(page.url()).toBe(url);
      expect(await stored()).toBe(before);

      for (const textScale of ["100%", "200%"]) {
        await page.evaluate((size) => {
          document.documentElement.style.fontSize = size;
        }, textScale);
        for (const width of [320, 390, 1440]) {
          await page.setViewportSize({ width, height: 900 });
          // Words in the short heading and the buttons stay whole.
          const split = await page.locator(".study-lookup").evaluate((card) =>
            [...card.querySelectorAll("h2, button")].flatMap((el) => {
              const text = el.firstChild as Text;
              return [...text.data.matchAll(/[^\s]+/g)]
                .filter((word) => {
                  const range = document.createRange();
                  range.setStart(text, word.index);
                  range.setEnd(text, word.index + word[0].length);
                  return range.getClientRects().length > 1;
                })
                .map((word) => word[0]);
            }),
          );
          expect.soft(split, `${width}px ${textScale}`).toEqual([]);
          for (const control of [input, button, status]) {
            const box = (await control.boundingBox())!;
            expect.soft(box.x, `${width}px ${textScale}`).toBeGreaterThanOrEqual(0);
            expect.soft(box.x + box.width, `${width}px ${textScale}`).toBeLessThanOrEqual(width);
          }
          expect.soft((await input.boundingBox())!.height).toBeGreaterThanOrEqual(44);
          expect.soft((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44);
        }
      }

      await page.emulateMedia({ media: "print" });
      await expect(page.locator(".study-lookup")).toBeHidden();
      await expect(page.locator(".study-plan ol")).toBeVisible();
    });

    test(`marks the found chapter in the ham plan only (${language})`, async ({
      page,
    }) => {
      test.setTimeout(180_000);
      const es = language === "es";
      await page.goto(`/study-guides?lang=${language}`);
      const input = page.locator("#lookup-id");
      const mark = page.locator(".study-lookup-mark");
      const note = page.locator(".study-lookup-next").getByRole("status");
      const chapter = (n: number) =>
        page.getByRole("checkbox", {
          name: es ? `Repasar el capítulo ${n}` : `Revisit chapter ${n}`,
          exact: true,
        });
      const revisits = page.locator(".study-plan li").filter({
        hasText: es ? "Repasar el capítulo 9" : "Revisit chapter 9",
      });
      await expect(input).toBeEnabled();

      // The ham card leads to the lookup.
      const link = page.locator("article#ham .study-lookup-link");
      await expect(link).toHaveText(es ? /Busca su capítulo/ : /Find its chapter/);
      await expect(page.locator("article#epa .study-lookup-link")).toHaveCount(0);
      await link.focus();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(/#lookup$/);
      await expect(page.locator("#lookup-title")).toBeInViewport();
      await page.keyboard.press("Tab");
      await expect(input).toBeFocused();

      // Set up an EPA plan with its own mark, and leave it on screen.
      const [ham, epa] = studyGuides;
      await page.getByRole("radio", { name: epa.title }).check();
      await chapter(2).check();
      await page.getByRole("combobox").selectOption("7");
      const epaPlan = await page.locator(".study-plan ol").innerText();

      await input.fill("T5C05");
      await page.keyboard.press("Enter");
      await expect(mark).toHaveText(
        es ? "Marcar el capítulo 9 para repasar" : "Mark chapter 9 for review",
      );
      await expect(note).toBeEmpty();
      await page.keyboard.press("Tab");
      await page.keyboard.press("Tab");
      await expect(mark).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(mark).toHaveText(
        es ? "Capítulo 9 marcado para repasar" : "Chapter 9 marked for review",
      );
      await expect(mark).toBeFocused();
      await expect(mark).toHaveAttribute("aria-disabled", "true");
      await expect(note).toContainText(es ? "plan de radio" : "ham plan");
      await page.keyboard.press("Enter");

      // The EPA choice, marks and plan are untouched.
      await expect(page.getByRole("radio", { name: epa.title })).toBeChecked();
      await expect(chapter(2)).toBeChecked();
      await expect(chapter(9)).not.toBeChecked();
      expect(await page.locator(".study-plan ol").innerText()).toBe(epaPlan);

      // Another question from the same chapter is already marked, once.
      await input.fill("T5A01");
      await page.keyboard.press("Enter");
      await expect(mark).toHaveAttribute("aria-disabled", "true");
      const results = await new AxeBuilder({ page }).include(".study-lookup").analyze();
      expect(results.violations).toEqual([]);

      await page.getByRole("radio", { name: ham.title }).check();
      await expect(chapter(9)).toBeChecked();
      await expect(chapter(2)).not.toBeChecked();
      await expect(revisits).toHaveCount(1);
      await expect(page.locator(".study-plan li")).toHaveCount(7);
      await page.emulateMedia({ media: "print" });
      await expect(revisits).toBeVisible();
      await expect(page.locator(".study-lookup")).toBeHidden();
      await page.emulateMedia({ media: "screen" });

      // Clearing it in the planner offers the button again.
      await chapter(9).uncheck();
      await expect(mark).not.toHaveAttribute("aria-disabled");
      await expect(note).toBeEmpty();
      await expect(revisits).toHaveCount(0);
    });
  }
});

test.describe("study guides without scripts", () => {
  test.use({ javaScriptEnabled: false });

  test("keeps the text, sample plan and Amazon links", async ({ page }) => {
    await page.goto("/study-guides");
    await expect(page.locator(".study-buy")).toHaveCount(2);
    await expect(page.locator("#lookup-id")).toBeDisabled();
    await expect(page.locator(".study-lookup button")).toBeDisabled();
    await expect(page.locator(".study-plan-paperback")).toHaveAttribute(
      "href",
      studyGuides[0].amazonHref,
    );
    await expect(page.locator(".study-plan li")).toHaveCount(10);
    await expect(page.getByRole("button", { name: "Print this plan" })).toBeDisabled();
  });
});
