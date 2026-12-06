import { expect, test } from '@playwright/test'

test('displays capabilities and opens a details modal', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: 'Engineering Showcase' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'View Details' })).toHaveCount(6)

  const aiCard = page.locator('article').filter({ hasText: 'AI-Powered Development' })
  await aiCard.getByRole('button', { name: 'View Details' }).click()

  const dialog = page.getByRole('dialog', { name: 'AI-Powered Development' })
  await expect(dialog).toBeVisible()
  await expect(dialog.getByText('Additional information')).toBeVisible()

  await dialog.getByRole('button', { name: 'Close', exact: true }).click()
  await expect(dialog).not.toBeVisible()
})

test('persists dark mode and keeps the details modal available', async ({ page }) => {
  await page.goto('/')

  const appShell = page.locator('.app-shell')
  const themeToggle = page.getByRole('button', { name: 'Dark mode' })

  await expect(appShell).toHaveAttribute('data-theme', 'light')
  await expect(themeToggle).toHaveAttribute('aria-pressed', 'false')

  await themeToggle.click()
  await expect(appShell).toHaveAttribute('data-theme', 'dark')
  await expect(themeToggle).toHaveAttribute('aria-pressed', 'true')

  await page.reload()
  await expect(appShell).toHaveAttribute('data-theme', 'dark')
  await expect(themeToggle).toHaveAttribute('aria-pressed', 'true')

  const aiCard = page.locator('article').filter({ hasText: 'AI-Powered Development' })
  await aiCard.getByRole('button', { name: 'View Details' }).click()

  const dialog = page.getByRole('dialog', { name: 'AI-Powered Development' })
  await expect(dialog).toBeVisible()
  await expect(dialog.getByText('Additional information')).toBeVisible()

  await dialog.getByRole('button', { name: 'Close', exact: true }).click()
  await expect(dialog).not.toBeVisible()
})
