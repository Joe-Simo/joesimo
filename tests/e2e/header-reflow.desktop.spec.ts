import { expect, type Page, test } from "@playwright/test";

/** Changes the browser's own text size setting, so em media queries respond too. */
async function setBrowserTextSize(page: Page, pixels: number) {
  const client = await page.context().newCDPSession(page);
  await client.send("Page.enable");
  await client.send("Page.setFontSizes", { fontSizes: { standard: pixels } });
}

async function outsideViewport(page: Page, selector: string) {
  return page.locator(selector).evaluateAll((elements) =>
    elements
      .filter((el) => el.checkVisibility() && !el.closest(".sr-only"))
      .filter((el) => {
        const box = el.getBoundingClientRect();
        return box.width > 1 && (box.left < -1 || box.right > innerWidth + 1);
      })
      .map((el) => el.getAttribute("aria-label") ?? el.textContent),
  );
}

for (const textSize of [16, 32]) {
  test(`header and its menus stay reachable at 320px (${textSize}px text)`, async ({
    page,
  }) => {
    test.setTimeout(180_000);
    await page.setViewportSize({ width: 320, height: 800 });
    await setBrowserTextSize(page, textSize);
    await page.goto("/");

    const controls = "header.site-header :is(a, button)";
    await expect(page.getByRole("button", { name: /theme:/i })).toBeEnabled();
    expect(await outsideViewport(page, controls)).toEqual([]);

    for (const name of [/open navigation/i, /language:/i, /theme:/i]) {
      const trigger = page.getByRole("button", { name });
      await trigger.focus();
      await expect(trigger).toBeFocused();
      await page.keyboard.press("Enter");
      const menu = page.locator('[data-slot="dropdown-menu-content"]');
      await expect(menu).toBeVisible();
      await page.waitForTimeout(400);
      expect(
        await outsideViewport(
          page,
          '[data-slot="dropdown-menu-content"], [data-slot="dropdown-menu-content"] [role^="menuitem"]',
        ),
      ).toEqual([]);
      await page.keyboard.press("Escape");
      await expect(menu).toBeHidden();
    }

    // At large text the header scrolls away instead of covering the page.
    await expect(page.locator("header.site-header")).toHaveCSS(
      "position",
      textSize === 32 ? "static" : "sticky",
    );
  });
}

for (const path of ["/", "/study-guides"]) {
  test(`keyboard reaches the content on ${path} at 320px with large text`, async ({
    page,
  }) => {
    test.setTimeout(180_000);
    await page.setViewportSize({ width: 320, height: 800 });
    await setBrowserTextSize(page, 32);
    await page.goto(path);
    await expect(page.getByRole("button", { name: /theme:/i })).toBeEnabled();

    const scope = path === "/" ? "#hub" : "main";
    const targets = page.locator(`${scope} :is(a, button, input, select)`);
    const count = await targets.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i += 1) {
      const target = targets.nth(i);
      if (!(await target.isVisible())) continue;
      await target.focus();
      await expect(target).toBeFocused();
      await expect(target).toBeInViewport();
      const box = (await target.boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(-1);
      expect(box.x + box.width).toBeLessThanOrEqual(321);
    }
  });
}
