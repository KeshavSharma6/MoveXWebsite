import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')

function readCentralAccent() {
  const cssPath = path.join(rootDir, 'src/index.css')
  const css = fs.readFileSync(cssPath, 'utf-8')
  const match = css.match(/--accent:\s*(#[0-9a-fA-F]{3,8})\s*;/)
  return match ? match[1] : '#fd4012'
}

async function generateBrandAssets() {
  const accent = readCentralAccent()
  const logoSrc = path.join(rootDir, 'src/assets/logo.png')
  const ogOutFile = path.join(rootDir, 'public/og-movexlabs.png')

  // Sync SVG + PNG favicons with the central --accent token
  const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <rect width="64" height="64" rx="14" fill="#000000"/>
  <path d="M17 16L47 48M47 16L17 48" stroke="${accent}" stroke-width="8.5" stroke-linecap="round"/>
</svg>
`
  fs.writeFileSync(path.join(rootDir, 'public/favicon.svg'), faviconSvg)
  await Promise.all([
    sharp(Buffer.from(faviconSvg)).resize(32, 32).png().toFile(path.join(rootDir, 'public/favicon-32x32.png')),
    sharp(Buffer.from(faviconSvg)).resize(180, 180).png().toFile(path.join(rootDir, 'public/apple-touch-icon.png'))
  ])

  const logoBuf = await sharp(logoSrc)
    .resize(52, 52, { fit: 'contain', background: { r: 10, g: 10, b: 10, alpha: 0 } })
    .png()
    .toBuffer()

  const svgOverlay = `
  <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="amberGlow" cx="85%" cy="15%" r="55%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.24" />
        <stop offset="55%" stop-color="${accent}" stop-opacity="0.06" />
        <stop offset="100%" stop-color="#0A0A0A" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="bottomGlow" cx="15%" cy="95%" r="48%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.12" />
        <stop offset="100%" stop-color="#0A0A0A" stop-opacity="0" />
      </radialGradient>
    </defs>

    <!-- Pure #0A0A0A dark surface -->
    <rect width="1200" height="630" fill="#0A0A0A" />
    <rect width="1200" height="630" fill="url(#amberGlow)" />
    <rect width="1200" height="630" fill="url(#bottomGlow)" />

    <!-- Subtle editorial frame -->
    <rect x="36" y="36" width="1128" height="558" rx="22" fill="none" stroke="rgba(255,255,255,0.10)" stroke-width="1.5" />

    <!-- Wordmark next to composited logo -->
    <text x="152" y="122" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="700" letter-spacing="-0.6" fill="#FFFFFF">
      Move<tspan fill="${accent}">X</tspan>Labs
    </text>

    <!-- Studio descriptor on top right -->
    <text x="1116" y="118" text-anchor="end" font-family="Consolas, monospace" font-size="18" font-weight="500" letter-spacing="0.5" fill="rgba(255,255,255,0.58)">
      REACT NATIVE STUDIO
    </text>

    <!-- Hairline rule under header -->
    <line x1="84" y1="168" x2="1116" y2="168" stroke="rgba(255,255,255,0.09)" stroke-width="1" />

    <!-- Core statement -->
    <text x="84" y="294" font-family="Segoe UI, Arial, sans-serif" font-size="68" font-weight="700" letter-spacing="-2.0" fill="#FFFFFF">
      Cursor got you to 80%.
    </text>
    <text x="84" y="380" font-family="Segoe UI, Arial, sans-serif" font-size="68" font-weight="700" letter-spacing="-2.0" fill="#FFFFFF">
      We ship <tspan fill="${accent}">the stubborn 20%.</tspan>
    </text>

    <!-- Subcopy -->
    <text x="84" y="452" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="400" fill="rgba(255,255,255,0.68)">
      Native iOS &amp; Android apps shipped to the App Store in 4–8 weeks.
    </text>

    <!-- Hairline rule above footer -->
    <line x1="84" y1="508" x2="1116" y2="508" stroke="rgba(255,255,255,0.09)" stroke-width="1" />

    <text x="84" y="552" font-family="Consolas, monospace" font-size="20" fill="rgba(255,255,255,0.72)">
      Fixed price · Weekly TestFlight drops · 100% your GitHub
    </text>
    <text x="1116" y="552" text-anchor="end" font-family="Consolas, monospace" font-size="20" font-weight="700" fill="${accent}">
      movexlabs.com
    </text>
  </svg>`

  await sharp(Buffer.from(svgOverlay))
    .composite([{ input: logoBuf, left: 84, top: 86 }])
    .png({ compressionLevel: 9 })
    .toFile(ogOutFile)

  console.log(`Synced favicons & og-movexlabs.png with accent ${accent} (${fs.statSync(ogOutFile).size} bytes)`)
}

generateBrandAssets().catch((err) => {
  console.error(err)
  process.exit(1)
})
