import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const sourceDir = path.resolve('public/assets/massage')
const outputDir = path.join(sourceDir, 'optimized')
const widths = [480, 768, 1152]

await fs.mkdir(outputDir, { recursive: true })

const names = (await fs.readdir(sourceDir))
  .filter((name) => /^massage-\d+\.png$/i.test(name))
  .sort()

for (const name of names) {
  const source = path.join(sourceDir, name)
  const metadata = await sharp(source).metadata()
  const stem = path.parse(name).name
  const usableWidths = widths.filter((width) => width <= metadata.width)

  for (const width of usableWidths) {
    await sharp(source)
      .resize({ width, withoutEnlargement: true })
      .avif({ quality: 72 })
      .toFile(path.join(outputDir, `${stem}-${width}.avif`))

    await sharp(source)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(path.join(outputDir, `${stem}-${width}.webp`))
  }

  console.log(`${name}: ${usableWidths.join(', ')}px`)
}
