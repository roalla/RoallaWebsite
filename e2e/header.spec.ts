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

    const toggle = page.getByLabel("Main navigation").getByRole("button", { name: "How We Help" });
    await toggle.click();
    const menu = page.locator('[aria-labelledby="digital-dropdown-desktop"]');
    await expect(menu.getByText("What needs to change next?", { exact: true })).toBeVisible();
    await expect(
      menu.locator('a[href="/en/solutions/need/growth-visibility"]'),
    ).toHaveAttribute("role", "menuitem");
    await expect(menu.getByRole("menuitem", { name: /Improve how work gets done/ })).toHaveAttribute("href", "/en/solutions/need/automation-ai");
    await expect(menu.getByRole("menuitem", { name: /Protect your data and manage risk/ })).toHaveAttribute("href", "/en/services/business-technology-risk");
    await expect(menu.getByRole("menuitem", { name: "Technology selection & supplier comparison" })).toHaveAttribute("href", "/en/services/technology-advisory");
    await expect(menu.getByRole("menuitem", { name: "Privacy policies & compliance" })).toHaveAttribute("href", "/en/services/security-risk-compliance");
    await expect(
      menu.getByRole("menuitem", { name: /View all outcome pathways/i }),
    ).toHaveAttribute("href", "/en/solutions");
    await expect(menu.getByRole("group", { name: "Browse services" }).getByRole("menuitem")).toHaveCount(11);
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.press("Enter");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await toggle.press("Escape");
    await expect(toggle).toBeFocused();
  });

  test("Technology Partners exposes three destinations grouped by audience", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/en");

    const navigation = page.getByLabel("Main navigation");
    await navigation.getByRole("button", { name: "Technology Partners", exact: true }).click();
    const menu = page.locator('[aria-labelledby="ecosystem-dropdown-desktop"]');
    await expect(menu.locator('a[role="menuitem"]')).toHaveCount(3);
    await expect(menu.getByText("For businesses")).toBeVisible();
    await expect(menu.getByText("For technology companies")).toBeVisible();
    await expect(menu.getByRole("menuitem", { name: /Our technology partners/ })).toHaveAttribute("href", "/en/partners");
    await expect(menu.getByRole("menuitem", { name: /How we stay independent/ })).toHaveAttribute("href", "/en/partners/evaluation-standard");
    await expect(menu.getByRole("menuitem", { name: /Bring your technology to market/ })).toHaveAttribute("href", "/en/partners/commercialization");
    await expect(navigation.getByRole("button", { name: "Technology Partners", exact: true })).toHaveCount(1);
  });

  test("digital portfolio remains a global destination", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/en");

    await expect(
      page
        .getByRole("contentinfo")
        .getByRole("link", { name: "Portfolio", exact: true }),
    ).toHaveAttribute("href", "/en/services/portfolio");
  });

  test("business advisory and workshops share one navigation category", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/en");

    const menuButton = page.getByRole("button", { name: "How We Help", exact: true })
    await expect(menuButton).toBeEnabled()
    await menuButton.press('Enter');
    const menu = page.getByRole("menu", { name: "How We Help" });
    await menu.locator("summary").filter({ hasText: "Advisory & Workshops" }).press("Enter");
    await expect(menu.getByRole("menuitem", { name: "Business planning & priorities" })).toHaveAttribute("href", "/en/services/business-advisory");
    await expect(menu.getByRole("menuitem", { name: "Team Workshops" })).toHaveAttribute("href", "/en/programs/workshops");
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
    await page.goto("/en/website-design");

    const promo = page.getByLabel("Main navigation").getByRole("link", { name: /website packages/i });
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
