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

  await dialog.getByRole('button', { name: 'Close' }).click()
  await expect(dialog).not.toBeVisible()
})
