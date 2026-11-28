import { test, expect } from "@playwright/test"

test("primary navigation reaches portfolio sections", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" })
  await page.waitForTimeout(3000)

  await page.getByRole("link", { name: "Projects", exact: true }).click()
  await expect(page.locator("#work")).toBeInViewport()

  await page.getByRole("link", { name: "Resume", exact: true }).click()
  await expect(page.locator("#resume")).toBeInViewport()

  await page.getByRole("link", { name: "Contact", exact: true }).click()
  await expect(page.locator("#contact")).toBeInViewport()
})
