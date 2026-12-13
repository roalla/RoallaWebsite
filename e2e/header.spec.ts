import { test, expect } from "@playwright/test";

test.describe("Header", () => {
  test("homepage has skip link and main content", async ({ page }) => {
    await page.goto("/");
    const skip = page.getByRole("link", { name: /skip to main content/i });
    await expect(skip).toHaveAttribute("href", "#main-content");
    await skip.focus();
    await expect(skip).toBeFocused();
    await expect(page.locator("#main-content")).toBeVisible();
  });

  test("How We Help exposes needs and the comprehensive outcome browser", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/en");

    await page.getByLabel("Main navigation").getByRole("button", { name: "How We Help" }).click();
    const menu = page.locator('[aria-labelledby="digital-dropdown-desktop"]');
    await expect(menu.getByText("What needs to change next?", { exact: true })).toBeVisible();
    await expect(
      menu.locator('a[href="/en/solutions/need/growth-visibility"]'),
    ).toHaveAttribute("role", "menuitem");
    await expect(
      menu.locator('a[href="/en/solutions/need/experience-products"]'),
    ).toHaveAttribute("role", "menuitem");
    await expect(
      menu.locator('a[href="/en/solutions/need/automation-ai"]'),
    ).toHaveAttribute("role", "menuitem");
    await expect(
      menu.locator('a[href="/en/solutions/need/security-compliance"]'),
    ).toHaveAttribute("role", "menuitem");
    await expect(menu.locator('a[href="/en/services/technology-advisory"]')).toHaveAttribute("role", "menuitem");
    await expect(menu.locator('a[href="/en/services/security-risk-compliance"]')).toHaveAttribute("role", "menuitem");
    await expect(
      menu.getByRole("menuitem", { name: /View all outcome pathways/i }),
    ).toHaveAttribute("href", "/en/solutions");
    await expect(menu.locator('a[role="menuitem"]')).toHaveCount(14);
  });

  test("Ecosystem exposes the approved desktop destinations without a duplicate", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/en");

    const navigation = page.getByLabel("Main navigation");
    await navigation.getByRole("button", { name: "Ecosystem", exact: true }).click();
    const menu = page.locator('[aria-labelledby="ecosystem-dropdown-desktop"]');
    await expect(menu.locator('a[role="menuitem"]')).toHaveCount(7);
    await expect(menu.getByRole("menuitem", { name: "Ecosystem Overview" })).toHaveAttribute("href", "/en/partners");
    await expect(menu.getByRole("menuitem", { name: "Bring your technology to market" })).toHaveAttribute("href", "/en/partners/commercialization");
    await expect(menu.getByRole("menuitem", { name: "Technology Providers" })).toHaveAttribute("href", "/en/partners/technology-providers");
    await expect(menu.getByRole("menuitem", { name: "Delivery Platforms" })).toHaveAttribute("href", "/en/partners/delivery-platforms");
    await expect(menu.getByRole("menuitem", { name: "Strategic Relationships" })).toHaveAttribute("href", "/en/partners/strategic-relationships");
    await expect(menu.getByRole("menuitem", { name: "How We Evaluate Solutions" })).toHaveAttribute("href", "/en/partners/evaluation-standard");
    await expect(menu.getByRole("menuitem", { name: "Commercial Transparency" })).toHaveAttribute("href", "/en/partners/compensation");
    await expect(navigation.getByRole("button", { name: "Ecosystem", exact: true })).toHaveCount(1);
  });

  test("digital portfolio remains a global destination", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/en");

    await expect(
      page
        .getByRole("contentinfo")
        .getByRole("link", { name: "Digital Portfolio" }),
    ).toHaveAttribute("href", "/en/services/portfolio");
  });

  test("business advisory and workshops share one navigation category", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/en");

    await page.getByLabel("Main navigation").getByRole("button", { name: "Advisory & Workshops" }).click();
    const menu = page.locator('[aria-labelledby="workshops-dropdown-desktop"]');
    await expect(menu.getByText("Advisory Outcomes", { exact: true })).toBeVisible();
    await expect(menu.getByText("Ways to Work With Us", { exact: true })).toBeVisible();
    await expect(menu.getByRole("menuitem", { name: /Business Advisory/ })).toHaveAttribute(
      "href",
      "/en/services/business-advisory",
    );
    await expect(menu.getByRole("menuitem", { name: /Team Workshops/ })).toHaveAttribute(
      "href",
      "/en/programs/workshops",
    );
    await expect(menu.getByRole("menuitem", { name: /Focus Circle/ })).toHaveCount(0);
  });

  test("primary service routes are reachable", async ({ page }) => {
    await page.goto("/en/services/business-advisory");
    await expect(
      page.getByRole("heading", {
        name: "Business guidance that turns priorities into execution.",
        level: 1,
      }),
    ).toBeVisible();

    await page.goto("/en/services/technology-advisory");
    await expect(
      page.getByRole("heading", {
        name: "Choose technology with confidence.",
        level: 1,
      }),
    ).toBeVisible();

    await page.goto("/en/services/digital");
    await expect(
      page.getByRole("heading", { name: "Digital Enablement", level: 1 }),
    ).toBeVisible();

    await page.goto("/en/services/digital-events");
    await expect(
      page.getByRole("heading", { name: "Make every event work harder for your business.", level: 1 }),
    ).toBeVisible();

    await page.goto("/en/services/portfolio");
    await expect(
      page.getByRole("heading", { name: "Digital Portfolio", level: 1 }),
    ).toBeVisible();
  });

  test("homepage hides founding client promo link", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/en");

    await expect(
      page.getByRole("link", { name: /website packages/i }),
    ).toHaveCount(0);
  });

  test("founding client promo appears on digital routes", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/en/services/digital");

    const promo = page.getByRole("link", { name: /website packages/i });
    await expect(promo).toBeVisible();
    await expect(promo).toHaveAttribute("href", "/en/website-package");
  });

  test("founding client promo is hidden on the offer page", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/en/website-package");

    await expect(
      page.getByRole("link", { name: /website packages/i }),
    ).toHaveCount(0);
  });
});
