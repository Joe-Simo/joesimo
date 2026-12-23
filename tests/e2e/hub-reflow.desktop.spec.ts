import { expect, test } from "@playwright/test";

import { iphoneApps, nordVpnAffiliateLink } from "../../src/lib/site-data";

const widths = [320, 360, 390, 768, 1024, 1440] as const;

for (const language of ["en", "es"] as const) {
  for (const textScale of [100, 200] as const) {
    test(`hub reflows without clipping (${language}, ${textScale}% text)`, async ({
      page,
    }) => {
      test.setTimeout(180_000);
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto("/#hub");
      if (language === "es") {
        await page.getByRole("button", { name: /language|idioma/i }).first().click();
        await page.getByRole("menuitemradio", { name: /espa/i }).click();
      }
      const hub = page.locator("#hub");
      await expect(hub.locator("h2")).toContainText(
        language === "es" ? "Apps, tiendas y enlaces" : "Apps, stores and links",
      );
      await page.evaluate((size) => {
        document.documentElement.style.fontSize = size;
      }, `${textScale}%`);

      for (const app of iphoneApps) {
        await expect(hub.locator(`a[href="${app.link.href}"]`)).toBeVisible();
      }

      const store = hub.locator('[data-product-slug="gumroad-store"]');
      await expect(store.locator("a")).toHaveCount(2);
      await expect(store.locator('a[href="https://joesimo.gumroad.com"]')).toBeVisible();
      await expect(
        store.locator('a[href="https://linework-meridian.pages.dev/"]'),
      ).toContainText(
        language === "es" ? "Ver la plantilla Meridian" : "Preview the Meridian",
      );
      await expect(hub.locator("a a")).toHaveCount(0);

      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        const problems = await hub.evaluate((root, scale) => {
          const found: string[] = [];
          const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            const parent = node.parentElement!;
            if (parent.closest(".sr-only") || !parent.checkVisibility()) continue;
            for (const match of node.textContent!.matchAll(/\S+/g)) {
              const range = document.createRange();
              range.setStart(node, match.index);
              range.setEnd(node, match.index + match[0].length);
              const rects = [...range.getClientRects()].filter((r) => r.width > 0);
              if (rects.some((r) => r.left < -1 || r.right > innerWidth + 1)) {
                found.push(`outside: ${match[0]}`);
              }
              // At default text size every word must stay on one line.
              if (scale === 100 && !match[0].includes("-") && new Set(rects.map((r) => Math.round(r.top))).size > 1) {
                found.push(`split: ${match[0]}`);
              }
            }
          }
          for (const el of root.querySelectorAll<HTMLElement>("h2, h3, p, a")) {
            if (el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0) found.push(`overflow: ${el.textContent}`);
            if (el.tagName === "P" && el.scrollHeight > el.clientHeight + 1) found.push(`clipped: ${el.textContent}`);
          }
          for (const card of root.querySelectorAll<HTMLElement>(".joe-product-card")) {
            const copy = card.querySelector("p")!;
            if (copy.clientWidth < card.clientWidth * 0.6) found.push(`squeezed: ${card.dataset.productSlug}`);
          }
          return found;
        }, textScale);
        expect.soft(problems, `${width}px`).toEqual([]);
      }
    });
  }
}

for (const language of ["en", "es"] as const) {
  test(`NordVPN card is neutral and disclosed before the link (${language})`, async ({
    page,
  }) => {
    await page.goto(`/?lang=${language}#hub`);
    const card = page.locator(".joe-vpn-card");
    const disclosure = card.locator(".joe-vpn-disclosure");
    const link = card.getByRole("link");
    const es = language === "es";

    await expect(card.getByRole("heading")).toHaveText("NordVPN");
    // The card has its own labelled block, apart from the shops Joe runs.
    const block = page.locator(".joe-product-block").filter({ has: card });
    await expect(block.locator("#hub-affiliate-title")).toHaveText(
      es ? "Enlace de afiliado" : "Affiliate link",
    );
    await expect(block.locator(".joe-product-card")).toHaveCount(0);
    await expect(card).toContainText(
      es
        ? "Consulta los planes y precios de VPN en el sitio del proveedor."
        : "Check current VPN plans and prices with the provider.",
    );
    await expect(card).not.toContainText(/recom|school|work|escuela|trabajo|ChessLM/i);
    await expect(disclosure).toBeVisible();
    await expect(disclosure).toHaveText(
      es
        ? "Si compras a través de este enlace de afiliado, puedo ganar una comisión."
        : "If you buy through this affiliate link, I may earn a commission.",
    );
    await expect(link).toHaveCount(1);
    await expect(link).toHaveAccessibleName(
      es ? /^Visitar NordVPN.*pestaña nueva/ : /^Visit NordVPN.*new tab/,
    );
    await expect(link).toHaveAccessibleDescription(await disclosure.innerText());
    await expect(link).toHaveAttribute("rel", /\bsponsored\b/);
    await expect(link).toHaveAttribute("href", nordVpnAffiliateLink.href);
    // Reading order: the disclosure always comes before the link.
    expect(
      await disclosure.evaluate(
        (el) =>
          el.compareDocumentPosition(document.querySelector(".joe-vpn-button")!) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ),
    ).toBeTruthy();
  });
}
