const pairs = [
  ['Primary text / black', '#F5F2EA', '#090909', 17.80],
  ['Secondary text / black', '#A6A29A', '#090909', 7.83],
  ['Secondary text / surface', '#A6A29A', '#1C1C1C', 6.70],
  ['Gold / black', '#F2C230', '#090909', 11.89],
  ['Black / gold', '#090909', '#F2C230', 11.89],
  ['Strong text / surface', '#D8D4CA', '#1C1C1C', 11.52],
]

function luminance(hex) {
  const rgb = [1, 3, 5].map((index) => Number.parseInt(hex.slice(index, index + 2), 16) / 255)
  const linear = rgb.map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]
}

function ratio(foreground, background) {
  const first = luminance(foreground)
  const second = luminance(background)
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05)
}

let failed = false
for (const [name, foreground, background, prior] of pairs) {
  const measured = ratio(foreground, background)
  const pass = measured >= 4.5
  console.log(`${name}: ${measured.toFixed(2)}:1 ${pass ? 'PASS' : 'FAIL'} (prior ${prior.toFixed(2)}:1)`)
  if (!pass) failed = true
}

const tertiaryOnCharcoal = ratio('#77736B', '#141414')
console.log(`Tertiary text / charcoal: ${tertiaryOnCharcoal.toFixed(2)}:1 FAIL/EXCLUDED`)
if (tertiaryOnCharcoal >= 4.5) failed = true

process.exit(failed ? 1 : 0)
