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

  test("Outcomes menu leads to the outcome pages", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/en");

    const navigation = page.getByRole("navigation", { name: "Main" });
    const toggle = navigation.getByRole("button", { name: "Outcomes" });
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    for (const slug of ["attract-more-customers", "improve-how-work-gets-done", "choose-technology-with-confidence", "protect-your-data", "bring-your-technology-to-market"]) {
      await expect(navigation.locator(`a[href="/en/outcomes/${slug}"]`)).toBeVisible();
    }
    await expect(navigation.locator('a[href="/en/solutions"]')).toBeVisible();
    await expect(navigation.locator('a[href="/en/services/ai-business-team"]')).toBeVisible();
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.press("Enter");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  test("Technology Partners exposes three destinations", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/en");

    const navigation = page.getByRole("navigation", { name: "Main" });
    await navigation.getByRole("button", { name: "Technology Partners", exact: true }).click();
    await expect(navigation.locator('a[href="/en/partners"]')).toBeVisible();
    await expect(navigation.locator('a[href="/en/partners/evaluation-standard"]')).toBeVisible();
    await expect(navigation.locator('a[href="/en/providers"]')).toBeVisible();
  });

  test("Services menu keeps every service destination", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/en");

    const navigation = page.getByRole("navigation", { name: "Main" });
    await navigation.getByRole("button", { name: "Services", exact: true }).click();
    await expect(navigation.getByRole("group")).toHaveCount(4);
    for (const href of [
      "/en/website-design",
      "/en/services/search-ai-visibility",
      "/en/services/customer-conversion-systems",
      "/en/services/ai-business-team",
      "/en/services/automation",
      "/en/services/technology-advisory",
      "/en/services/business-advisory",
      "/en/programs/workshops",
      "/en/services/security-risk-compliance",
      "/en/services/post-quantum-readiness",
    ]) {
      await expect(navigation.locator(`a[href="${href}"]`).first()).toBeVisible();
    }
    await expect(navigation.getByRole("link", { name: "See all services" })).toHaveAttribute("href", "/en/services");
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

  test("mobile menu opens, lists services and closes with Escape", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/en");

    const menuButton = page.getByRole("button", { name: "Open menu" });
    await menuButton.click();
    const mobileNav = page.getByRole("navigation", { name: "Mobile" });
    await mobileNav.getByRole("button", { name: "Services", exact: true }).click();
    await expect(mobileNav.locator('a[href="/en/programs/workshops"]')).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(mobileNav).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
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

    const promo = page.getByRole("banner").getByRole("link", { name: /website packages/i });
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
