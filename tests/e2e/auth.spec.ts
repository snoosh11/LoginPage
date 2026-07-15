import { expect, test } from "@playwright/test";

test.describe("Авторизація", () => {
  test("AUTH-01: відображає форму входу", async ({ page }) => {
    await page.goto("/login");

    await expect(page.getByText("Вхід для співробітників", { exact: true }).last()).toBeVisible();
    await expect(page.locator('input[name="email"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toHaveAttribute("type", "password");
    await expect(page.getByRole("button", { name: "Увійти через Google" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Забули пароль?" })).toHaveAttribute("href", "/forgot-password");
  });

  test("AUTH-02: показує введений пароль", async ({ page }) => {
    await page.goto("/login");
    const password = page.locator('input[name="password"]');
    await password.fill("Secret123");
    await page.getByRole("button", { name: "toggle password visibility" }).click();

    await expect(password).toHaveAttribute("type", "text");
    await expect(password).toHaveValue("Secret123");
  });

  test("AUTH-03: показує успішний стан відновлення пароля", async ({ page }) => {
    await page.goto("/forgot-password");
    await page.locator('input[name="email"]').fill("owner@example.com");
    await page.getByRole("button", { name: "Скинути пароль" }).click();

    await expect(page.getByText("Лист відправлено", { exact: true })).toBeVisible();
    await expect(page.getByText("owner@example.com", { exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "Повернутися до входу" })).toHaveAttribute("href", "/login");
  });
});
