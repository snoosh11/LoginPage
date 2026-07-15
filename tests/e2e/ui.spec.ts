import { expect, test } from "@playwright/test";

test("UI-01: перемикає інтерфейс на англійську", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("button", { name: "UA" }).click();
  await page.getByRole("menuitem", { name: "English" }).click();

  await expect(page.getByRole("button", { name: "EN" })).toBeVisible();
  await expect(page.getByText("Employee login", { exact: true }).last()).toBeVisible();
  await page.getByRole("link", { name: "Join" }).first().click();
  await expect(page).toHaveURL(/\/register$/);
  await expect(page.getByText("Create an account for your school or team.", { exact: true })).toBeVisible();
});

test("UI-02: mobile-сторінки не мають горизонтального overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  for (const path of [
    "/register",
    "/email-confirmed?email=very.long.email.address%40example.com",
  ]) {
    await page.goto(path);
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  }
});
