// One-off asset preparation: run `npm run assets` after changing photos or the
// social image. Writes into public/, which is committed.
//   source photos: assets-src/ (originals from design.iith.ac.in)
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const SRC = new URL('../assets-src/', import.meta.url)
const OUT = new URL('../public/', import.meta.url)
await mkdir(new URL('images/', OUT), { recursive: true })

const photos = [
  ['Srikar-AVR.jpg', 'srikar-avr'],
  ['Department-of-Design-IIT-Hyderabad-Join-Cultural-Exchange-in-Thailand.jpg', 'thailand-embassy'],
  ['Department-of-Design-IIT-Hyderabad-Join-Cultural-Exchange-in-Thailandcover.jpg', 'thailand-statue'],
]

for (const [file, name] of photos) {
  const input = await readFile(new URL(file, SRC))
  await sharp(input).jpeg({ quality: 82, mozjpeg: true }).toFile(new URL(`images/${name}.jpg`, OUT).pathname)
  await sharp(input).webp({ quality: 80 }).toFile(new URL(`images/${name}.webp`, OUT).pathname)
}

// Social card, 1200 x 630. Type on white with the five project colours.
const colours = ['#17203a', '#b14e2a', '#eed79a', '#e3e6ea', '#d6dccd']
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#ffffff"/>
  <text x="80" y="250" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="104" font-weight="500" letter-spacing="-4" fill="#111111">Srikar A V R</text>
  <text x="84" y="330" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="38" fill="#5c5c5c">Architect and industrial designer</text>
  <text x="84" y="382" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="38" fill="#5c5c5c">Department of Design, IIT Hyderabad</text>
  ${colours.map((c, i) => `<rect x="${80 + i * 216}" y="470" width="200" height="80" fill="${c}"/>`).join('')}
</svg>`
await sharp(Buffer.from(og)).png().toFile(new URL('og.png', OUT).pathname)

// Favicons: a black tile with the initial.
const icon = (size, radius) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="${radius}" fill="#111111"/>
  <text x="32" y="45" text-anchor="middle" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="40" font-weight="600" fill="#ffffff">S</text>
</svg>`
await writeFile(new URL('favicon.svg', OUT), icon(64, 12))
await sharp(Buffer.from(icon(32, 12))).png().toFile(new URL('favicon.png', OUT).pathname)
await sharp(Buffer.from(icon(180, 0))).png().toFile(new URL('apple-touch-icon.png', OUT).pathname)

console.log('assets written')
