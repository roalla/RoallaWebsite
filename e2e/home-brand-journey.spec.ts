import { test, expect } from "@playwright/test";

test.describe("Homepage brand journey", () => {
  test("site shows business outcomes and connected technology practices", async ({
    page,
  }) => {
    await page.goto("/en");

    await expect(
      page.getByRole("heading", {
        name: "What would you like to be better?",
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "The kinds of change teams hire us for" }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "Advice and delivery stay connected" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Explore the ecosystem" })).toBeVisible();
    await expect(page.locator("#why-roalla")).toBeVisible();
  });

  test("service terminology stays behind a secondary disclosure", async ({ page }) => {
    await page.goto("/en");
    const disclosure = page.getByText("Already know what you need? Browse services", { exact: true });
    await expect(disclosure).toBeVisible();
    await expect(page.getByRole("link", { name: "SEO and AI visibility" })).toBeHidden();
    await disclosure.click();
    await expect(page.getByRole("link", { name: "SEO and AI visibility" })).toBeVisible();
  });
});
