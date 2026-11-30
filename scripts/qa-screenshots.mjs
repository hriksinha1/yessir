import puppeteer from 'puppeteer-core'

const chromePath = process.env.CHROME_PATH || '/usr/bin/google-chrome'
const baseUrl = process.env.QA_URL || 'http://127.0.0.1:5173/'
const mode = process.argv.includes('--motion') ? 'motion' : 'reduced'
const outputDir = process.argv.includes('--baseline') ? 'qa/baseline' : `qa/${mode}`

const viewports = [
  [320, 700],
  [360, 800],
  [375, 812],
  [390, 844],
  [414, 896],
  [430, 932],
  [768, 1024],
  [820, 1180],
  [1024, 768],
  [1280, 800],
  [1366, 768],
  [1440, 900],
  [1600, 900],
  [1920, 1080],
]

const browser = await puppeteer.launch({
  executablePath: chromePath,
  headless: true,
  args: ['--no-sandbox'],
})

await import('node:fs/promises').then(({ mkdir }) => mkdir(outputDir, { recursive: true }))

for (const [width, height] of viewports) {
  const page = await browser.newPage()
  await page.setViewport({ width, height, deviceScaleFactor: 1 })
  await page.emulateMediaFeatures([
    {
      name: 'prefers-reduced-motion',
      value: mode === 'reduced' ? 'reduce' : 'no-preference',
    },
  ])
  await page.goto(baseUrl, { waitUntil: 'networkidle0' })

  const pageHeight = await page.evaluate(() => document.body.scrollHeight)
  if (mode === 'motion') {
    for (let y = 0; y < pageHeight; y += 700) {
      await page.evaluate((position) => window.scrollTo(0, position), y)
      await new Promise((resolve) => setTimeout(resolve, 24))
    }
  }

  await page.evaluate(() => window.scrollTo(0, 0))
  await new Promise((resolve) => setTimeout(resolve, 150))
  await page.screenshot({
    path: `${outputDir}/${width}x${height}.png`,
    fullPage: true,
  })

  const result = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    brokenImages: [...document.images].filter((image) => image.complete && image.naturalWidth === 0).length,
  }))
  console.log(`${width}x${height} ${JSON.stringify(result)}`)
  await page.close()
}

await browser.close()
