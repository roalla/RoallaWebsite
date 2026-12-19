import { test, expect } from "@playwright/test";

test.describe("Services brand journey", () => {
  test("consulting page shows plain services and how we work", async ({
    page,
  }) => {
    await page.goto("/en/services/business-advisory");

    await expect(
      page.getByRole("heading", {
        name: "Business guidance that turns priorities into execution.",
        level: 1,
      }),
    ).toBeVisible();
    await expect(
      page.getByText(/Prepare.*Transform.*Emerge.*Soar/),
    ).toHaveCount(0);
    await expect(page.locator("#pillar-prepare")).toHaveCount(0);
    await expect(page.locator("#pillar-transform")).toHaveCount(0);
    await expect(page.locator("#pillar-emerge")).toHaveCount(0);
    await expect(page.locator("#pillar-soar")).toHaveCount(0);

    await expect(
      page.getByRole("heading", { name: "Strategy & Roadmaps", level: 3 }),
    ).toBeVisible();
    const outcomes = page.locator("#business-outcomes");
    await expect(
      outcomes.getByRole("heading", {
        name: "Turn competing priorities into focused, measurable execution.",
        level: 2,
      }),
    ).toBeVisible();
    await expect(outcomes.locator("img")).toHaveCount(3);
    await expect(
      outcomes.getByRole("link", { name: "Explore operations improvement" }),
    ).toHaveAttribute("href", "#operations");
    await expect(
      page.getByRole("heading", {
        name: "Operations & Process Improvement",
        level: 3,
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        name: "Leadership & Team Enablement",
        level: 3,
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        name: "Data, Innovation & Digital Readiness",
        level: 3,
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        name: "Technology Advisory & Solution Sourcing",
        level: 2,
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Explore Technology Advisory" }),
    ).toHaveAttribute("href", "/en/services/technology-advisory");

    await expect(
      page.getByRole("heading", { name: "How we work with you", level: 2 }),
    ).toBeVisible();
    await expect(
      page.getByText(
        "Discovery call to align on goals, constraints, and urgency.",
      ),
    ).toBeVisible();
  });

  test("technology partners page lists partners, the advisor network, and independence commitments", async ({ page }) => {
    await page.goto("/en/partners");

    await expect(page.getByRole("heading", { name: "The technology partners we work with", level: 1 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Providers and delivery partners", level: 2 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Wider access through Telarus", level: 2 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "How we stay independent", level: 2 })).toBeVisible();
    await expect(page.getByText("A listing is not an endorsement")).toBeVisible();
    await expect(page.getByRole("link", { name: /how we compare options and when we are paid/i })).toHaveAttribute("href", "/en/partners/evaluation-standard");
  });

  for (const locale of ["en", "fr"]) {
    test(`digital index routes to eight specialized pages in ${locale}`, async ({ page }) => {
      await page.goto(`/${locale}/services/digital`);
      const hub = page.locator("#digital-builds");
      await expect(hub.locator("header a")).toHaveCount(1);
      const schema = await page.locator('script[type="application/ld+json"]').evaluateAll(scripts =>
        scripts.map(script => JSON.parse(script.textContent ?? "{}")).find(item => item["@type"] === "CollectionPage"),
      );
      expect(schema?.mainEntity.itemListElement).toHaveLength(8);
      expect(schema?.inLanguage).toBe(locale);
      const groups = [
        ["website-design", "services/digital-products", "services/digital-events"],
        ["services/automation", "services/ai-agents"],
        ["services/search-ai-visibility", "services/customer-conversion-systems?entry=digital-enablement", "services/managed-optimization"],
      ];
      const tiles = hub.locator('details[name="service-outcomes"]');
      await expect(tiles).toHaveCount(groups.length);
      for (const [index, paths] of groups.entries()) {
        const tile = tiles.nth(index);
        await tile.locator("summary").click();
        for (const path of paths) await expect(tile.locator(`a[href="/${locale}/${path}"]`)).toBeVisible();
      }
      await hub.getByText(locale === "en" ? "Buy, build, connect or improve?" : "Acheter, créer, connecter ou améliorer?", { exact: true }).click();
      await expect(hub.locator("ol a").filter({ hasText: locale === "en" ? "regular rhythm" : "rythme régulier" })).toHaveAttribute("href", `/${locale}/services/managed-optimization`);
    });
  }

  test("service jump nav scrolls to section", async ({ page }) => {
    await page.goto("/en/services/business-advisory");
    await page
      .getByRole("link", { name: "Leadership & Team Enablement", exact: true })
      .click();
    await expect(page.locator("#leadership")).toBeInViewport();
  });
});
