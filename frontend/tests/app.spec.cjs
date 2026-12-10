const { test, expect } = require("@playwright/test");

test("landing page loads correctly", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByText("sweety.", { exact: true })).toBeVisible();

  await expect(
    page.getByRole("link", { name: "Start tracking" }),
  ).toHaveAttribute("href", "/register");

  await expect(
    page.getByRole("link", { name: "Log in" }).first(),
  ).toHaveAttribute("href", "/login");

  await expect(page.getByText("Your overview")).toBeVisible();
});

test("complete user journey", async ({ page }) => {
  const email = `test${Date.now()}@example.com`;
  const password = "password123";

  // Register
  await page.goto("/register");

  await page.locator('input[name="name"]').fill("Playwright User");
  await page.locator('input[name="email"]').fill(email);
  await page.locator('input[name="password"]').fill(password);
  await page.locator('input[name="confirmPassword"]').fill(password);

  await page.locator('button[type="submit"]').click();

  await expect(page).toHaveURL(/login/);

  // Login
  await page.locator('input[name="email"]').fill(email);
  await page.locator('input[name="password"]').fill(password);
  await page.locator('button[type="submit"]').click();

  await expect(page).toHaveURL(/dashboard/);
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();

  // Add a reading
  await page.getByRole("button", { name: "Add Reading" }).click();

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  const date = [
    yesterday.getFullYear(),
    String(yesterday.getMonth() + 1).padStart(2, "0"),
    String(yesterday.getDate()).padStart(2, "0"),
  ].join("-");

  await page.locator('input[name="reading_date"]').fill(date);
  await page.locator('select[name="slot"]').selectOption("Morning fasting");
  await page.locator('input[name="glucose_level"]').fill("110");

  await page.getByRole("button", { name: "Save Reading" }).click();

  await expect(page.getByText("110 mg/dL")).toBeVisible();

  // Open reports
  await page.getByRole("link", { name: "Reports" }).click();

  await expect(page).toHaveURL(/reports/);
  await expect(page.getByRole("heading", { name: "Reports" })).toBeVisible();
});
