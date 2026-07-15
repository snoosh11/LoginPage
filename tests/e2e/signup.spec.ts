import { expect, test, type Locator, type Page } from "@playwright/test";

const field = (page: Page, name: string) =>
  page.locator(`input[name="${name}"]`);

async function top(locator: Locator) {
  const box = await locator.boundingBox();
  expect(box).not.toBeNull();
  return box!.y;
}

test.describe("Реєстрація", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/register");
  });

  test("SU-01: відображає основні елементи форми", async ({ page }) => {
    await expect(page.getByText("Приєднатись", { exact: true })).toBeVisible();
    await expect(field(page, "schoolName")).toBeVisible();
    await expect(field(page, "email")).toBeVisible();
    await expect(field(page, "phone")).toBeVisible();
    await expect(field(page, "password")).toHaveAttribute("type", "password");
    await expect(page.locator('input[name="source"][value="google"]')).toBeChecked();
    await expect(field(page, "sourceOther")).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Додати" })).toBeVisible();
  });

  test("SU-02: показує поле 'Інше' на горизонталі з паролем", async ({ page }) => {
    await page.getByLabel("Інше", { exact: true }).check();
    const sourceOther = field(page, "sourceOther");
    await expect(sourceOther).toBeVisible();

    expect(Math.abs((await top(sourceOther)) - (await top(field(page, "password"))))).toBeLessThanOrEqual(1);
  });

  test("SU-03: зберігає однакові відступи та позиції після вибору 'Інше'", async ({ page }) => {
    const names = ["schoolName", "email", "phone", "password"];
    const before = await Promise.all(names.map((name) => top(field(page, name))));

    const gaps = before.slice(1).map((value, index) => value - before[index]);
    for (const gap of gaps.slice(1)) {
      expect(Math.abs(gap - gaps[0])).toBeLessThanOrEqual(1);
    }

    await page.getByLabel("Інше", { exact: true }).check();
    await expect(field(page, "sourceOther")).toBeVisible();

    const after = await Promise.all(names.map((name) => top(field(page, name))));
    after.forEach((value, index) => {
      expect(Math.abs(value - before[index])).toBeLessThanOrEqual(1);
    });

  });

  test("SU-04: перемикає видимість пароля без втрати значення", async ({ page }) => {
    const password = field(page, "password");
    await password.fill("StrongPassword123");

    const toggle = page.getByRole("button", { name: "toggle password visibility" });
    await toggle.click();
    await expect(password).toHaveAttribute("type", "text");
    await expect(password).toHaveValue("StrongPassword123");

    await toggle.click();
    await expect(password).toHaveAttribute("type", "password");
  });

  test("SU-05: переходить до умов і повертається до реєстрації", async ({ page }) => {
    await page.getByRole("link", { name: "умови угоди" }).click();
    await expect(page).toHaveURL(/\/terms-and-conditions$/);
    await expect(page.getByText("Умови користування", { exact: true })).toBeVisible();

    await page.getByRole("button", { name: "Повернутися до реєстрації" }).click();
    await expect(page).toHaveURL(/\/register$/);
  });
});
