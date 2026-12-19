/**
 * Datos de la red de partículas del inicio, compartidos por la versión 3D (NetworkScene)
 * y la de respaldo en Canvas 2D (NetworkCanvas). Sin Three.js, para que el respaldo sea liviano.
 */

// Colores del logo: cian → violeta → magenta (de izquierda a derecha, como en el anillo)
const CYAN = [0x3a / 255, 0xd8 / 255, 0xff / 255]
const VIOLET = [0x7b / 255, 0x5c / 255, 0xff / 255]
const MAGENTA = [0xff / 255, 0x3f / 255, 0xa4 / 255]

export const clamp = (x, a, b) => Math.min(b, Math.max(a, x))
export const lerp = (a, b, t) => a + (b - a) * t
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}

function gradientAt(t, out, i) {
  const [from, to, k] = t < 0.5 ? [CYAN, VIOLET, t * 2] : [VIOLET, MAGENTA, (t - 0.5) * 2]
  for (let c = 0; c < 3; c++) out[i * 3 + c] = lerp(from[c], to[c], k)
}

/**
 * Trazos del emblema del logo (anillo, N, triángulo y barra), medidos sobre la imagen
 * y pasados a unidades 3D. Radio del anillo = 2.3.
 */
export const EMBLEM_STROKES = [
  { type: 'ring', r: 2.3 },
  { type: 'line', a: [-0.78, -1.52], b: [-0.78, 1.29] }, // N: palo izquierdo
  { type: 'line', a: [-0.78, 1.29], b: [0.79, -1.52] }, // N: diagonal
  { type: 'line', a: [0.79, -1.52], b: [0.79, 1.29] }, // N: palo derecho
  { type: 'line', a: [-1.33, -1.04], b: [0, 1.55] }, // triángulo izquierdo
  { type: 'line', a: [0, 1.55], b: [1.37, -1.12] }, // triángulo derecho
  { type: 'line', a: [-1.69, -0.23], b: [1.7, -0.23] }, // barra horizontal
]

/** Ancho que ocupa el emblema, para achicarlo en pantallas angostas. */
export const EMBLEM_WIDTH = 4.8

const strokeLength = (s) => (s.type === 'ring' ? Math.PI * 2 * s.r : Math.hypot(s.b[0] - s.a[0], s.b[1] - s.a[1]))

/** Reparte `count` puntos a lo largo de los trazos y devuelve también qué puntos se unen con líneas. */
function sampleEmblem(count) {
  const lengths = EMBLEM_STROKES.map(strokeLength)
  const total = lengths.reduce((a, b) => a + b, 0)
  const targets = []
  const pairs = []
  let used = 0
  EMBLEM_STROKES.forEach((s, k) => {
    const n = k === EMBLEM_STROKES.length - 1 ? count - used : Math.max(2, Math.round((count * lengths[k]) / total))
    const start = targets.length
    for (let i = 0; i < n; i++) {
      if (s.type === 'ring') {
        const ang = (i / n) * Math.PI * 2 + Math.PI / 2
        targets.push({ x: Math.cos(ang) * s.r, y: Math.sin(ang) * s.r, z: 0 })
      } else {
        const t = n === 1 ? 0 : i / (n - 1)
        targets.push({ x: lerp(s.a[0], s.b[0], t), y: lerp(s.a[1], s.b[1], t), z: 0.05 })
      }
      if (i > 0) pairs.push(start + i - 1, start + i)
    }
    if (s.type === 'ring') pairs.push(start + n - 1, start)
    used += n
  })
  return { targets, pairs }
}

/** Arma la red inicial (cáscara alrededor del centro) y el emblema al que viajan los puntos. */
export function buildNetwork(count) {
  let seed = 11
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646

  const starts = []
  for (let i = 0; i < count; i++) {
    const u = rand() * 2 - 1
    const theta = rand() * Math.PI * 2
    const r = 2.7 + rand() * 1.9
    const s = Math.sqrt(1 - u * u)
    starts.push({ x: r * s * Math.cos(theta) * 1.25, y: r * u * 0.78, z: r * s * Math.sin(theta) * 0.55 })
  }

  // Líneas de la red: vecinos cercanos, máximo 3 por punto
  const netPairs = []
  const links = new Array(count).fill(0)
  for (let i = 0; i < count; i++) {
    for (let j = i + 1; j < count; j++) {
      if (links[i] >= 3 || links[j] >= 3) continue
      const a = starts[i]
      const b = starts[j]
      if (Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) < 1.45) {
        links[i]++
        links[j]++
        netPairs.push(i, j)
      }
    }
  }

  const { targets, pairs: emblemPairs } = sampleEmblem(count)
  const delays = starts.map(() => rand() * 0.35)

  const startColors = new Float32Array(count * 3)
  const targetColors = new Float32Array(count * 3)
  starts.forEach((v, i) => gradientAt(clamp((v.x + 4.5) / 9, 0, 1), startColors, i))
  targets.forEach((v, i) => gradientAt(clamp((v.x + 4.5) / 9, 0, 1), targetColors, i))

  return { count, starts, targets, delays, netPairs, emblemPairs, startColors, targetColors }
}

/**
 * Calcula dónde está cada punto y de qué color, según el giro de la red (`angle`),
 * cuánto se ha formado el emblema (`m`, de 0 a 1) y cuánto se achica para entrar (`fit`).
 */
export function updateNetwork(data, angle, m, fit, positions, colors) {
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  for (let i = 0; i < data.count; i++) {
    const s = data.starts[i]
    const t = data.targets[i]
    const local = smoothstep(data.delays[i], data.delays[i] + 0.65, m)
    // Posición de la red girando, y luego viaje hacia su lugar en el emblema
    positions[i * 3] = lerp(s.x * cos + s.z * sin, t.x * fit, local)
    positions[i * 3 + 1] = lerp(s.y, t.y * fit, local)
    positions[i * 3 + 2] = lerp(-s.x * sin + s.z * cos, t.z, local)
    for (let c = 0; c < 3; c++) {
      colors[i * 3 + c] = lerp(data.startColors[i * 3 + c], data.targetColors[i * 3 + c], local)
    }
  }
}

/** Cuánto se ha formado el emblema según el avance del scroll del inicio. */
export const morphAmount = (progress) => smoothstep(0.12, 0.72, progress)

/** Opacidad de las líneas de la red y del emblema según `m`. */
export const netOpacity = (m) => 0.5 * (1 - m)
export const emblemOpacity = (m) => 0.95 * smoothstep(0.55, 1, m)

// Cámara compartida por las dos versiones
export const CAMERA_Z = 9
export const CAMERA_FOV = 45
export const POINT_SIZE = 0.11
export const particleCount = (isMobile) => (isMobile ? 110 : 180)
