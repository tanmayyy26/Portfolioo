import { test, expect } from "@playwright/test"

test("resume tabs and contact form expose their content", async ({ page }) => {
  await page.goto("/resume", { waitUntil: "domcontentloaded" })
  await page.getByRole("button", { name: "Certificates", exact: true }).click()
  await expect(page.getByRole("heading", { name: "Introduction to Generative AI Studio" })).toBeVisible()

  await page.goto("/contact", { waitUntil: "domcontentloaded" })
  await expect(page.getByRole("heading", { name: "Let's work together" })).toBeVisible()
  await expect(page.getByPlaceholder("Email address")).toBeVisible()
  await expect(page.getByRole("button", { name: "Send message" })).toBeVisible()
})
