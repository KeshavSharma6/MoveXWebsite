import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')

async function run() {
  const logoSrc = path.join(rootDir, 'src/assets/logo.png')
  const requitSrc = path.join(rootDir, 'public/requit-logo.jpg')

  if (fs.existsSync(logoSrc)) {
    const logoMeta = await sharp(logoSrc).metadata()
    console.log(`Source logo.png: ${logoMeta.width}x${logoMeta.height} (${fs.statSync(logoSrc).size} bytes)`)

    // High-res WebP for React src/assets and public root URL (used by Organization schema + crisp navbar/footer)
    const srcWebp = path.join(rootDir, 'src/assets/logo.webp')
    const publicWebp = path.join(rootDir, 'public/logo.webp')

    await sharp(logoSrc)
      .resize(128, 128, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .webp({ quality: 90, alphaQuality: 100 })
      .toFile(srcWebp)

    await sharp(logoSrc)
      .resize(256, 256, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .webp({ quality: 92, alphaQuality: 100 })
      .toFile(publicWebp)

    console.log(`Generated src/assets/logo.webp (${fs.statSync(srcWebp).size} bytes)`)
    console.log(`Generated public/logo.webp (${fs.statSync(publicWebp).size} bytes)`)
  }

  if (fs.existsSync(requitSrc)) {
    const requitMeta = await sharp(requitSrc).metadata()
    console.log(`Source requit-logo.jpg: ${requitMeta.width}x${requitMeta.height} (${fs.statSync(requitSrc).size} bytes)`)

    const requitWebp = path.join(rootDir, 'public/requit-logo.webp')
    await sharp(requitSrc)
      .resize(240, 240, { fit: 'cover' })
      .webp({ quality: 88 })
      .toFile(requitWebp)

    console.log(`Generated public/requit-logo.webp (${fs.statSync(requitWebp).size} bytes)`)
  }
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
