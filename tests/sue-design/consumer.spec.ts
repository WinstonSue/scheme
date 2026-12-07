import { test, expect } from '@playwright/test'
for (const [index, framework] of ['react', 'vue'].entries()) {
  test.describe(framework, () => {
    let pageErrors: string[] = []
    test.beforeEach(async ({ page }) => {
      pageErrors = []
      let firstError = true
      page.on('pageerror', (error) => {
        pageErrors.push(error.message)
        if (firstError) console.error(`${framework}: ${error.stack}`)
        firstError = false
      })
      await page.goto(`http://127.0.0.1:${5190 + index}`)
      expect(
        await page.evaluate(() => {
          const c = (window as any).controls
          return !!(
            c?.FormDialog.Portal &&
            c?.FormDrawer.Portal &&
            c?.Input.OTP &&
            c?.Input.Search
          )
        })
      ).toBe(true)
      await expect(page.getByTestId('auto').locator('input')).toHaveValue(
        'initial'
      )
    })
    test.afterEach(() => {
      expect(pageErrors).toEqual([])
    })
    test('controls bind actual values, incomplete OTP and deletion, without early completion', async ({
      page,
    }) => {
      await page.getByTestId('auto').locator('input').fill('free text')
      await page.getByTestId('mentions').locator('textarea').fill('Hello @Sue')
      await page
        .getByTestId('segmented')
        .getByText('Beta', { exact: true })
        .click()
      const otp = page.getByTestId('otp').locator('input')
      await otp.nth(0).fill('1')
      await otp.nth(1).fill('2')
      await expect
        .poll(() => page.evaluate(() => (window as any).form.values.otp))
        .toBe('12')
      expect(
        await page.evaluate(() => (window as any).counters.completed)
      ).toBe(0)
      await otp.nth(1).fill('')
      await expect
        .poll(() => page.evaluate(() => (window as any).form.values.otp))
        .toBe('1')
      await otp.nth(1).fill('2')
      await otp.nth(2).fill('3')
      await otp.nth(3).fill('4')
      await expect
        .poll(() => page.evaluate(() => (window as any).form.values.otp))
        .toBe('1234')
      expect(
        await page.evaluate(() => (window as any).counters.completed)
      ).toBe(1)
      expect(
        await page.evaluate(() => (window as any).form.values.segmented)
      ).toBe('b')
      await page.getByTestId('search').locator('input').press('Enter')
      expect(await page.evaluate(() => (window as any).counters.searched)).toBe(
        1
      )
      expect(await page.evaluate(() => (window as any).form.values.auto)).toBe(
        'free text'
      )
      expect(
        await page.evaluate(() => (window as any).form.values.mentions)
      ).toBe('Hello @Sue')
    })
    test('rating and scalar/range sliders store numbers through native interactions', async ({
      page,
    }) => {
      await page.getByTestId('rating').getByRole('radio').nth(3).click()
      await expect
        .poll(() => page.evaluate(() => (window as any).form.values.rating))
        .toBe(4)
      await page.getByTestId('slider').getByRole('slider').press('ArrowRight')
      await expect
        .poll(() => page.evaluate(() => (window as any).form.values.slider))
        .toBe(26)
      await page
        .getByTestId('range')
        .getByRole('slider')
        .first()
        .press('ArrowRight')
      await expect
        .poll(() =>
          page.evaluate(() => (window as any).form.values.range.slice())
        )
        .toEqual([11, 30])
    })
    test('tabs, collapse, upload list and array rows render through the real components', async ({
      page,
    }) => {
      await expect(page.getByTestId('tabValue').locator('input')).toHaveValue(
        'Tab content'
      )
      await page.getByRole('tab', { name: 'Second', exact: true }).click()
      await expect(
        page.getByTestId('secondValue').locator('input')
      ).toBeVisible()
      await expect(
        page.getByTestId('collapseValue').locator('input')
      ).toHaveValue('Collapse content')
      await expect(page.getByTestId('rows').locator('tbody input')).toHaveCount(
        2
      )
      await page
        .getByTestId('rows')
        .locator('[class$="array-base-addition"]')
        .click()
      await expect(page.getByTestId('rows').locator('tbody input')).toHaveCount(
        3
      )
      await page
        .getByTestId('rows')
        .getByRole('button', { name: 'Remove row', exact: true })
        .first()
        .click()
      await expect(page.getByTestId('rows').locator('tbody input')).toHaveCount(
        2
      )
      expect(
        await page.evaluate(() => (window as any).form.values.rows[0].name)
      ).toBe('Bob')
      await page
        .getByTestId('upload')
        .locator('input[type=file]')
        .setInputFiles({
          name: 'test.txt',
          mimeType: 'text/plain',
          buffer: Buffer.from('test'),
        })
      await expect
        .poll(() =>
          page.evaluate(
            () =>
              Array.isArray((window as any).form.values.upload) &&
              (window as any).form.values.upload[0]?.name
          )
        )
        .toBe('test.txt')
    })
    test('date/time, serialized colors, readPretty and reset retain their value contracts', async ({
      page,
    }) => {
      await expect(page.getByTestId('date').locator('input')).toHaveValue(
        '2026-10-22'
      )
      await expect(page.getByTestId('time').locator('input')).toHaveValue(
        '12:30:00'
      )
      await page.getByTestId('date').locator('input').click()
      await expect(page.locator('.sue-picker-dropdown').last()).toBeVisible()
      await page.getByTestId('date').locator('input').fill('2026-10-23')
      await page.getByTestId('date').locator('input').press('Enter')
      await expect
        .poll(() => page.evaluate(() => (window as any).form.values.date))
        .toBe('2026-10-23')
      await page.keyboard.press('Escape')
      await page
        .getByTestId('color')
        .locator('.sue-color-picker-trigger')
        .click()
      await expect(page.locator('.sue-color-picker-panel').last()).toBeVisible()
      await page.keyboard.press('Escape')
      await page.evaluate(() => {
        ;(window as any).form.setValues({
          otp: '1234',
          segmented: 'b',
          range: [20, 40],
        })
        ;(window as any).form.setPattern('readPretty')
      })
      await expect(page.getByTestId('otp')).toContainText('••••')
      await expect(page.getByTestId('segmented')).toContainText('Beta')
      await expect(page.getByTestId('range')).toContainText('20 ~ 40')
      await expect(page.getByTestId('gradient')).toContainText(
        '#1677ff 0% ~ #52c41a 100%'
      )
      const gradient = await page.evaluate(() =>
        JSON.parse(JSON.stringify((window as any).form.values.gradient))
      )
      expect(gradient).toEqual([
        { color: '#1677ff', percent: 0 },
        { color: '#52c41a', percent: 100 },
      ])
      await page.getByRole('button', { name: 'Edit', exact: true }).click()
      await page.getByRole('button', { name: 'Reset', exact: true }).click()
      await expect(
        page.getByTestId('otp').locator('input').first()
      ).toHaveValue('')
    })
    test('date/time ranges round-trip string arrays through native pickers', async ({
      page,
    }) => {
      const dates = page.getByTestId('dateRange').locator('input')
      const times = page.getByTestId('timeRange').locator('input')
      await expect(dates.nth(0)).toHaveValue('2026-10-21')
      await expect(dates.nth(1)).toHaveValue('2026-10-23')
      await expect(times.nth(0)).toHaveValue('09:00:00')
      await expect(times.nth(1)).toHaveValue('18:00:00')
      await dates.nth(0).fill('2026-10-20')
      await dates.nth(0).press('Enter')
      await dates.nth(1).press('Enter')
      await page.getByTestId('auto').locator('input').click()
      await expect
        .poll(() =>
          page.evaluate(() => (window as any).form.values.dateRange.slice())
        )
        .toEqual(['2026-10-20', '2026-10-23'])
      await page.evaluate(() =>
        (window as any).form.setValues({ timeRange: ['10:30:00', '19:45:00'] })
      )
      await expect(times.nth(0)).toHaveValue('10:30:00')
      await expect(times.nth(1)).toHaveValue('19:45:00')
      expect(
        await page.evaluate(() =>
          JSON.parse(JSON.stringify((window as any).form.values.timeRange))
        )
      ).toEqual(['10:30:00', '19:45:00'])
    })
    test('theme variables, sizes, nested providers and overlay surfaces stay in sync', async ({
      page,
    }) => {
      const value = (id: string, key: string) =>
        page
          .getByTestId(id)
          .evaluate(
            (node, key) => getComputedStyle(node).getPropertyValue(key).trim(),
            key
          )
      await expect
        .poll(() => value('auto', '--schema-border-radius-base'))
        .toBe('8px')
      await page.evaluate(() => {
        ;(window as any).setAppearance('dark')
        ;(window as any).setBrand('#d4380d')
        ;(window as any).setSize('small')
      })
      await expect
        .poll(() => value('auto', '--schema-component-background'))
        .toBe('#181818')
      await expect.poll(() => value('auto', '--schema-height-sm')).toBe('28px')
      await expect(
        page.getByTestId('auto').locator('.sue-select').first()
      ).toHaveCSS('height', '28px')
      await page.evaluate(() => (window as any).setSize('large'))
      await expect(
        page.getByTestId('auto').locator('.sue-select').first()
      ).toHaveCSS('height', '36px')
      await page.evaluate(() => (window as any).setSize('default'))
      await expect(
        page.getByTestId('auto').locator('.sue-select').first()
      ).toHaveCSS('height', '32px')
      await page.getByTestId('date').locator('input').click()
      expect(
        await page
          .locator('.sue-picker-panel')
          .last()
          .evaluate((node) => getComputedStyle(node).backgroundColor)
      ).not.toBe('rgb(255, 255, 255)')
      await page.keyboard.press('Escape')
      await expect
        .poll(() => value('nested', '--schema-component-background'))
        .toBe('#ffffff')
      expect(await value('auto', '--schema-primary-color')).not.toBe(
        await value('nested', '--schema-primary-color')
      )
      await page.getByRole('button', { name: 'Dialog', exact: true }).click()
      await expect(page.locator('.sue-modal-container')).toBeVisible()
      expect(
        await page
          .locator('.sue-modal-container')
          .evaluate((node) => getComputedStyle(node).backgroundColor)
      ).not.toBe('rgb(255, 255, 255)')
      await page.locator('.sue-modal-close').click()
      await page.getByRole('button', { name: 'Drawer', exact: true }).click()
      await expect(page.locator('.sue-drawer-section')).toBeVisible()
      expect(
        await page
          .locator('.sue-drawer-section')
          .evaluate((node) => getComputedStyle(node).backgroundColor)
      ).not.toBe('rgb(255, 255, 255)')
    })
    test('color changes, gradient edits and clear persist only JSON values', async ({
      page,
    }) => {
      await page
        .getByTestId('color')
        .locator('.sue-color-picker-trigger')
        .click()
      await page
        .locator('.sue-color-picker-hex-input input')
        .last()
        .fill('ff0000')
      await expect
        .poll(() => page.evaluate(() => (window as any).form.values.color))
        .toMatch(/^(rgb\(255,\s*0,\s*0\)|#ff0000)$/)
      await page
        .getByRole('button', { name: 'Clear color', exact: true })
        .click()
      await expect
        .poll(() => page.evaluate(() => (window as any).form.values.color))
        .toBe('')
      await page.getByTestId('auto').locator('input').click()
      await page
        .getByTestId('gradient')
        .locator('.sue-color-picker-trigger')
        .click()
      await page
        .locator('.sue-color-picker-hex-input input')
        .last()
        .fill('ff0000')
      await expect
        .poll(() =>
          page.evaluate(() => (window as any).form.values.gradient[0].color)
        )
        .toMatch(/^(rgb\(255,\s*0,\s*0\)|#ff0000)$/)
      const stops = await page.evaluate(() =>
        JSON.parse(JSON.stringify((window as any).form.values.gradient))
      )
      expect(stops).toHaveLength(2)
      expect(stops[0].percent).toBe(0)
      expect(stops[1].percent).toBe(100)
      expect(stops.every((stop: any) => typeof stop.color === 'string')).toBe(
        true
      )
    })
    test('readOnly and disabled controls resist edits, and validation feedback has themed styling', async ({
      page,
    }) => {
      await page.evaluate(() => (window as any).form.setPattern('readOnly'))
      await expect(
        page.getByTestId('otp').locator('input').first()
      ).toBeDisabled()
      await expect(
        page.getByTestId('slider').locator('.sue-slider')
      ).toHaveClass(/sue-slider-disabled/)
      await page.evaluate(() => {
        ;(window as any).form.setPattern('disabled')
      })
      await expect(page.getByTestId('auto').locator('input')).toBeDisabled()
      await page.evaluate(() => {
        const form = (window as any).form
        form.setPattern('editable')
        form.query('auto').take().selfErrors = ['Required input']
      })
      await expect(page.getByTestId('auto')).toContainText('Required input')
      expect(
        await page
          .getByTestId('auto')
          .locator('input')
          .evaluate((node) => getComputedStyle(node).borderColor)
      ).not.toBe('rgb(217, 217, 217)')
    })
    test('array-table column resizing preserves limits and calls the business callback', async ({
      page,
    }) => {
      const handle = page
        .getByTestId('rows')
        .locator('.sue-table-column-resize-handle')
        .first()
      await expect(handle).toBeVisible()
      const box = (await handle.boundingBox())!
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
      await page.mouse.down()
      await page.mouse.move(box.x + 500, box.y + box.height / 2)
      await page.mouse.up()
      await expect
        .poll(() => page.evaluate(() => (window as any).counters.resized))
        .toBe(1)
      await expect(page.getByTestId('rows').locator('col').first()).toHaveCSS(
        'width',
        '240px'
      )
    })
  })
}
