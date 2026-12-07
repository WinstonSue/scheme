import { test, expect } from '@playwright/test'

test('sandbox inherits the designer theme and updates an already open iframe', async ({
  page,
}) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('http://127.0.0.1:5193')
  const frame = page.frameLocator('iframe')
  await expect(frame.getByRole('textbox')).toHaveValue('Sandbox input')
  await frame
    .getByRole('textbox')
    .evaluate((node) => node.setAttribute('data-preserved', 'true'))
  await expect(frame.locator('body')).toHaveAttribute('data-theme', 'light')
  await expect
    .poll(() =>
      frame
        .locator('body')
        .evaluate((node) =>
          getComputedStyle(node).getPropertyValue('--dn-custom').trim()
        )
    )
    .toBe('light')
  await page.getByRole('button', { name: 'Toggle theme' }).click()
  await expect(frame.locator('body')).toHaveAttribute('data-theme', 'dark')
  await expect
    .poll(() =>
      frame
        .locator('body')
        .evaluate((node) =>
          getComputedStyle(node).getPropertyValue('--dn-custom').trim()
        )
    )
    .toBe('dark')
  await expect(frame.getByRole('textbox')).toHaveValue('Sandbox input')
  await expect(frame.getByRole('textbox')).toHaveAttribute(
    'data-preserved',
    'true'
  )
  await expect
    .poll(() =>
      frame
        .getByTestId('sandbox-field')
        .evaluate((node) =>
          getComputedStyle(node)
            .getPropertyValue('--schema-component-background')
            .trim()
        )
    )
    .toBe('#181818')
  await expect(frame.locator('body')).toHaveCSS(
    'background-color',
    'rgb(24, 24, 24)'
  )
  const brand = await page
    .locator('.dn-app')
    .evaluate((node) =>
      getComputedStyle(node).getPropertyValue('--dn-brand-color').trim()
    )
  expect(
    await frame
      .getByTestId('sandbox-field')
      .evaluate((node) =>
        getComputedStyle(node).getPropertyValue('--schema-primary-color').trim()
      )
  ).toBe(brand)
  await page.getByRole('button', { name: 'Clear variables' }).click()
  await expect
    .poll(() =>
      frame
        .locator('body')
        .evaluate((node) =>
          getComputedStyle(node).getPropertyValue('--dn-custom').trim()
        )
    )
    .toBe('')
  expect(errors).toEqual([])
})
