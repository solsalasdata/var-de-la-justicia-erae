import { expect, test } from '@playwright/test'

for (const path of ['/', '/en/', '/pt/']) {
  test(`keeps the mobile hero stable while fonts load on ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 412, height: 823 })
    await page.addInitScript(() => {
      window.layoutShifts = []
      new PerformanceObserver((list) => {
        window.layoutShifts.push(...list.getEntries().filter((entry) => !entry.hadRecentInput).map((entry) => entry.value))
      }).observe({ type: 'layout-shift', buffered: true })
    })
    let releaseFonts
    const fonts = new Promise((resolve) => { releaseFonts = resolve })
    await page.route('**/*.woff2', async (route) => {
      await fonts
      await route.continue()
    })
    try {
      await page.goto(path, { waitUntil: 'domcontentloaded' })
      const hero = page.locator('#inicio img')
      await expect(hero).toBeVisible()
      // Observe the fallback after the browser's short optional font block period.
      await expect.poll(() => page.evaluate(() => document.timeline.currentTime)).toBeGreaterThan(250)
      const before = await hero.boundingBox()
      releaseFonts()
      await page.evaluate(async () => {
        await document.fonts.ready
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      })
      const after = await hero.boundingBox()
      expect(Math.abs(after.y - before.y)).toBeLessThan(2)
      expect(await page.evaluate(() => window.layoutShifts.reduce((sum, value) => sum + value, 0))).toBeLessThanOrEqual(0.02)
    } finally {
      releaseFonts()
    }
  })
}

for (const [path, teacher] of [['/', 'Modo docente'], ['/en/', 'Teaching mode'], ['/pt/', 'Modo docente']]) {
  test(`keeps the navigation inside the viewport on ${path}`, async ({ page }) => {
    await page.goto(path)
    const nav = page.getByRole('navigation').first()
    const overflow = () => nav.evaluate((element) => element.scrollWidth - element.clientWidth)
    await expect.poll(overflow).toBe(0)
    await nav.getByRole('button', { name: teacher }).press('Space')
    await expect.poll(overflow).toBe(0)
  })
}
