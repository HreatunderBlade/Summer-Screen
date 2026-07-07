import { chromium } from 'playwright'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

async function captureDashboard() {
  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  })

  const page = await browser.newPage({
    viewport: {
      width: 1920,
      height: 1080
    }
  })

  try {
    await page.goto('http://127.0.0.1:10001', {
      waitUntil: 'networkidle'
    })

    await page.waitForTimeout(3000)

    const screenshotsDir = join(__dirname, '../docs/screenshots')
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
    const screenshotPath = join(screenshotsDir, `dashboard-${timestamp}.png`)

    await page.screenshot({
      path: screenshotPath,
      fullPage: false
    })

    console.log(`截图已保存: ${screenshotPath}`)
  } catch (error) {
    console.error('截图失败:', error)
    process.exit(1)
  } finally {
    await browser.close()
  }
}

captureDashboard()
