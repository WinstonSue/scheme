import { test, expect } from '@playwright/test'

test('docs site smoke when preview is available', async ({ page }) => {
  const base = process.env.E2E_BASE_URL
  test.skip(!base, 'Set E2E_BASE_URL to run live smoke tests')
  await page.goto(base as string)
  await expect(page.locator('body')).toBeVisible()
})

test('schema-vue app smoke when preview is available', async ({ page }) => {
  const base = process.env.E2E_VUE_URL
  test.skip(!base, 'Set E2E_VUE_URL to run live smoke tests')
  await page.goto(base as string)
  await expect(page.locator('body')).toBeVisible()
})

test('designable playground smoke when preview is available', async ({
  page,
}) => {
  const base = process.env.E2E_DESIGNABLE_URL
  test.skip(!base, 'Set E2E_DESIGNABLE_URL to run live smoke tests')
  await page.goto(base as string)
  await expect(page.locator('body')).toBeVisible()
})
