import puppeteer from 'puppeteer-core'

const chromePath = process.env.CHROME_PATH || '/usr/bin/google-chrome'
const baseUrl = process.env.QA_URL || 'http://127.0.0.1:5173/'
const browser = await puppeteer.launch({
  executablePath: chromePath,
  headless: true,
  args: ['--no-sandbox'],
})

const page = await browser.newPage()
await page.setViewport({ width: 390, height: 844 })
await page.emulateMediaFeatures([
  { name: 'prefers-reduced-motion', value: 'reduce' },
])

const errors = []
page.on('console', (message) => {
  if (message.type() === 'error') errors.push(message.text())
})
page.on('pageerror', (error) => errors.push(error.message))

await page.goto(baseUrl, { waitUntil: 'networkidle0' })
await page.click('.menu-button')
await new Promise((resolve) => setTimeout(resolve, 100))
const mobile = await page.evaluate(() => ({
  drawerOpen: document.querySelector('.mobile-nav')?.classList.contains('open'),
  firstFocus: document.activeElement?.textContent?.trim() === 'Home',
  overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
}))
await page.keyboard.press('Escape')

await page.evaluate(() => document.querySelector('#locations')?.scrollIntoView())
await new Promise((resolve) => setTimeout(resolve, 300))
await page.click('.city-selector button:nth-child(2)')
await new Promise((resolve) => setTimeout(resolve, 300))
const city = await page.evaluate(() => ({
  name: document.querySelector('.price-card p')?.textContent,
  price: document.querySelector('.price-card strong')?.textContent,
  live: document.querySelector('.price-card')?.getAttribute('aria-live'),
}))

await page.evaluate(() => document.querySelector('#faq')?.scrollIntoView())
await new Promise((resolve) => setTimeout(resolve, 300))
await page.click('.faq-item:nth-child(2) button')
await new Promise((resolve) => setTimeout(resolve, 300))
const faq = await page.evaluate(() => ({
  expanded: document.querySelector('.faq-item:nth-child(2) button')?.getAttribute('aria-expanded'),
  hidden: document.querySelector('#faq-answer-1')?.hidden,
}))

console.log(JSON.stringify({ mobile, city, faq, errors }))
await browser.close()

if (errors.length || !mobile.drawerOpen || !mobile.firstFocus || mobile.overflow || city.name !== 'Mumbai' || faq.expanded !== 'true') {
  process.exit(1)
}
