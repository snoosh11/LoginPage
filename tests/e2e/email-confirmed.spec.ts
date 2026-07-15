import { expect, test } from "@playwright/test";

test.describe("Підтвердження email", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/email-confirmed?email=owner%40example.com");
  });

  test("EMAIL-01: показує підтверджену адресу", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Пошту підтверджено" })).toBeVisible();
    await expect(page.getByText("owner@example.com", { exact: true })).toBeVisible();
  });

  test("EMAIL-02: має правильні посилання входу та Telegram-підтримки", async ({ page }) => {
    await expect(page.getByRole("button", { name: "Увійти" })).toHaveAttribute("href", "/login");

    const support = page.getByRole("link", { name: "Звернутися в підтримку" });
    await expect(support).toHaveAttribute("href", "https://t.me/vooptysupport");
    await expect(support).toHaveAttribute("target", "_blank");
    await expect(support).toHaveAttribute("rel", "noopener noreferrer");
  });
});
