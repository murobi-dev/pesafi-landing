import { connect, phone, desktop } from './cdp.mjs'

const mode = process.argv[2] === 'mobile' ? 'mobile' : 'desktop'
const prefix = process.argv[3] || mode
const width = mode === 'mobile' ? 390 : 1440
const height = mode === 'mobile' ? 844 : 900

const page = await connect()
if (mode === 'mobile') await phone(page, width, height)
else await desktop(page, width, height)

await page.goto(undefined, 1800)
const scrollHeight = await page.eval('document.documentElement.scrollHeight')
const steps = Math.ceil(scrollHeight / height)

for (let i = 0; i < steps; i++) {
  await page.eval(`window.scrollTo(0, ${i * height})`)
  await page.sleep(200)
  await page.screenshot(`${prefix}-${i}.png`)
}

if (page.errors.length) console.error('PAGE ERRORS:', page.errors)
console.log(`scrollHeight=${scrollHeight} steps=${steps}`)
page.close()
