// Prepara un vitral generado para el sitio (SPEC-005, plan §2): borra el fondo azul que toca los bordes
// y escribe un WebP con alfa. Es una herramienta de autoría; su resultado se versiona en app/assets/vitrales/.
//
// Uso: node scripts/preparar-vitral.mjs <entrada.png> <salida.webp> [tolerancia=48]
import sharp from 'sharp'

const [input, output, toleranceArg] = process.argv.slice(2)
if (!input || !output) {
  console.error('Uso: node scripts/preparar-vitral.mjs <entrada.png> <salida.webp> [tolerancia=48]')
  process.exit(1)
}
const tolerance = Number(toleranceArg ?? 48)

const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
const { width, height } = info
const at = (x, y) => (y * width + x) * 4

// Color de fondo: promedio de las cuatro esquinas.
const corners = [at(0, 0), at(width - 1, 0), at(0, height - 1), at(width - 1, height - 1)]
const background = [0, 1, 2].map((channel) => corners.reduce((sum, index) => sum + data[index + channel], 0) / corners.length)
const isBackground = (index) => Math.hypot(data[index] - background[0], data[index + 1] - background[1], data[index + 2] - background[2]) <= tolerance

// Relleno por inundación desde todo el borde: solo se borra el fondo conectado con el exterior,
// nunca un azul del interior de la ventana.
const cleared = new Uint8Array(width * height)
const stack = []
for (let x = 0; x < width; x++) stack.push(x, 0, x, height - 1)
for (let y = 0; y < height; y++) stack.push(0, y, width - 1, y)
while (stack.length > 0) {
  const y = stack.pop()
  const x = stack.pop()
  const pixel = y * width + x
  if (cleared[pixel] || !isBackground(pixel * 4)) continue
  cleared[pixel] = 1
  if (x > 0) stack.push(x - 1, y)
  if (x < width - 1) stack.push(x + 1, y)
  if (y > 0) stack.push(x, y - 1)
  if (y < height - 1) stack.push(x, y + 1)
}

// Un píxel de erosión: el borde que toca lo borrado queda semitransparente para evitar un halo azul.
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const pixel = y * width + x
    if (cleared[pixel]) { data[pixel * 4 + 3] = 0; continue }
    const touches = (x > 0 && cleared[pixel - 1]) || (x < width - 1 && cleared[pixel + 1]) || (y > 0 && cleared[pixel - width]) || (y < height - 1 && cleared[pixel + width])
    if (touches) data[pixel * 4 + 3] = 128
  }
}

await sharp(data, { raw: { width, height, channels: 4 } }).trim({ threshold: 0 }).webp({ quality: 82, alphaQuality: 90 }).toFile(output)
const meta = await sharp(output).metadata()
console.log(`${output}: ${meta.width}×${meta.height}, fondo ${background.map(Math.round).join(',')} borrado`)
