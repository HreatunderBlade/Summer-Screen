import { test, expect } from '@playwright/test'

test.describe('Dashboard', () => {
  test('should render dashboard correctly', async ({ page }) => {
    await page.goto('http://127.0.0.1:10001')

    await page.waitForLoadState('networkidle')

    await expect(page.locator('h1')).toHaveText('如意数据大屏')

    const metricCards = page.locator('.metric-card')
    await expect(metricCards).toHaveCount(4)

    const charts = page.locator('.chart-container')
    await expect(charts).toHaveCount(5)

    const alerts = page.locator('.alert-container')
    await expect(alerts).toBeVisible()
  })

  test('should have no console errors', async ({ page }) => {
    const errors: string[] = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text())
      }
    })

    await page.goto('http://127.0.0.1:10001')
    await page.waitForLoadState('networkidle')

    expect(errors.length).toBe(0)
  })
})
