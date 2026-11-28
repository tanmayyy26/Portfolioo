import { test, expect } from "@playwright/test"

test("projects page renders project cards and actions", async ({ page }) => {
  await page.goto("/work", { waitUntil: "domcontentloaded" })
  await expect(page.getByRole("heading", { name: "Car Website" })).toBeVisible()

  await page.getByRole("heading", { name: "WorldSim" }).hover()
  await expect(page.getByRole("link", { name: "GITHUB" }).first()).toBeVisible()
  await expect(page.getByRole("link", { name: "LIVE DEMO" }).first()).toBeVisible()
})
