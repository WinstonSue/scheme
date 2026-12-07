import { test, expect } from '@playwright/test'

test('designer inserts, edits, previews, exports and reloads a material in both themes', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('http://127.0.0.1:5192')
  const source = page
    .locator('.dn-resource-item')
    .filter({ hasText: /Auto.?Complete|自动补全|자동 완성/ })
    .first()
  await expect(source).toBeVisible()
  const canvas = page.locator('.dn-component-tree').first()
  await expect(canvas).toBeVisible()
  const from = (await source.boundingBox())!,
    to = (await canvas.boundingBox())!
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2)
  await page.mouse.down()
  await page.mouse.move(
    from.x + from.width / 2 + 12,
    from.y + from.height / 2 + 12,
    { steps: 3 }
  )
  await page.mouse.move(
    to.x + to.width / 2,
    to.y + Math.min(100, to.height / 2),
    { steps: 12 }
  )
  await page.mouse.up()
  const label = canvas.locator('[data-content-editable="title"]').first()
  await expect(label).toBeVisible()
  await label.dblclick()
  await expect(label).toHaveAttribute('contenteditable', 'true')
  await label.fill('Edited auto complete')
  await label.press('Enter')
  await page.getByRole('button', { name: 'Preview', exact: true }).click()
  await expect(page.locator('.dn-workspace-panel')).toContainText(
    'Edited auto complete'
  )
  await expect(
    page.locator('.dn-workspace-panel .sue-select-auto-complete input')
  ).toBeVisible()
  await page.getByRole('button', { name: '切换明暗主题', exact: true }).click()
  await expect(page.locator('.dn-app')).toHaveAttribute('data-theme', 'dark')
  expect(
    await page
      .locator('.dn-app')
      .evaluate((node) =>
        getComputedStyle(node).getPropertyValue('--dn-component-background')
      )
  ).toBe('#181818')
  await page.getByRole('button', { name: 'Design', exact: true }).click()
  await expect(
    canvas.locator('[data-content-editable="title"]').first()
  ).toHaveText('Edited auto complete')
  await page.getByRole('button', { name: 'Schema', exact: true }).click()
  const editor = page.locator('.dn-workspace-panel .monaco-editor textarea')
  await expect(editor).toBeVisible({ timeout: 20000 })
  await editor.focus()
  await page.keyboard.press('ControlOrMeta+A')
  await page.keyboard.press('ControlOrMeta+C')
  const exported = await page.evaluate(() => navigator.clipboard.readText())
  const json = JSON.parse(exported)
  const field = Object.values(json.schema.properties)[0] as any
  expect(field['x-component']).toBe('AutoComplete')
  expect(field.title).toBe('Edited auto complete')
  field.title = 'Reloaded auto complete'
  // Use Monaco's public model API to load the exported JSON as one valid edit.
  await page.evaluate((value) => {
    const monaco = (window as any).monaco
    const model = monaco.editor
      .getModels()
      .find((item: any) => item.getLanguageId() === 'json')
    model.setValue(value)
  }, JSON.stringify(json, null, 2))
  await page.getByRole('button', { name: 'Design', exact: true }).click()
  await expect(
    canvas.locator('[data-content-editable="title"]').first()
  ).toHaveText('Reloaded auto complete')
  await page.getByRole('button', { name: 'Code', exact: true }).click()
  await expect(editor).toBeVisible()
  await editor.focus()
  await page.keyboard.press('ControlOrMeta+A')
  await page.keyboard.press('ControlOrMeta+C')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    'AutoComplete'
  )
  await page.getByRole('button', { name: 'Preview', exact: true }).click()
  await expect(page.locator('.dn-workspace-panel')).toContainText(
    'Reloaded auto complete'
  )
  expect(errors).toEqual([])
})
