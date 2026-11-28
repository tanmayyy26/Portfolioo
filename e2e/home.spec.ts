import { test, expect } from "@playwright/test"

test("homepage hero and theme controls load", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" })
  await expect(page.getByRole("heading", { name: /Hello I'm Tanmay Wagh/i })).toBeVisible()
  await expect(page.getByRole("link", { name: "Download CV" })).toBeVisible()

  const themeButton = page.getByRole("button", { name: "Toggle theme" })
  await expect(themeButton).toBeVisible()
  await themeButton.click()
  await expect(themeButton).toBeVisible()
})
