import fs from 'node:fs'
import sharp from 'sharp'

const viewports = ['320x700', '360x800', '375x812', '390x844', '414x896', '430x932', '768x1024', '820x1180', '1024x768', '1280x800', '1366x768', '1440x900', '1600x900', '1920x1080']

async function raw(path) {
  return sharp(path).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
}

let changed = 0
for (const viewport of viewports) {
  const baseline = `qa/baseline/${viewport}.png`
  const current = `qa/reduced/${viewport}.png`
  if (!fs.existsSync(baseline) || !fs.existsSync(current)) continue
  const a = await raw(baseline)
  const b = await raw(current)
  if (a.info.width !== b.info.width || a.info.height !== b.info.height) {
    console.log(`${viewport} dimension mismatch`)
    changed++
    continue
  }
  let differing = 0
  for (let i = 0; i < a.data.length; i += 4) {
    if (
      Math.abs(a.data[i] - b.data[i]) > 2 ||
      Math.abs(a.data[i + 1] - b.data[i + 1]) > 2 ||
      Math.abs(a.data[i + 2] - b.data[i + 2]) > 2
    ) differing++
  }
  const ratio = differing / (a.info.width * a.info.height)
  console.log(`${viewport} changed=${(ratio * 100).toFixed(4)}%`)
  if (ratio > 0.001) changed++
}

process.exit(changed ? 1 : 0)
