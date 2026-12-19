/**
 * Forma del emblema del logo (src/assets/logo.jpg, 1024 px), medida sobre la imagen
 * y pasada a unidades 3D: el anillo tiene radio 2.3 y el centro del anillo es (0, 0).
 */

const CX = 512
const CY = 440
const RING_PX = 297
export const RING_R = 2.3
const K = RING_R / RING_PX

/** Píxel de la imagen → unidades 3D. */
export const fromPx = (x, y) => [(x - CX) * K, (CY - y) * K]

// La N: palos de 75 px de ancho, de y=248 a y=648, de x=345 a x=675
const L = (345 - CX) * K
const R = (675 - CX) * K
const T = (CY - 248) * K
const B = (CY - 648) * K
const S = 75 * K // ancho de los palos
const D = 1.0 // alto de la diagonal medido en vertical (da un ancho parecido al de los palos)

/** Contorno de la N (polígono simple, en sentido antihorario). */
export const N_OUTLINE = [
  [L, B],
  [L + S, B],
  [L + S, T - D],
  [R - S, B],
  [R, B],
  [R, T],
  [R - S, T],
  [R - S, B + D],
  [L + S, T],
  [L, T],
]

/** Líneas centrales de la N (para la versión 2D). */
export const N_CENTERLINES = [
  [[L + S / 2, B], [L + S / 2, T]],
  [[L + S / 2, T], [R - S / 2, B]],
  [[R - S / 2, B], [R - S / 2, T]],
]

// Destello horizontal con puntas: de x=245 a x=778, a la altura del centro
const SPIKE_L = (245 - CX) * K
const SPIKE_R = (778 - CX) * K
export const SPIKE_OUTLINE = [
  [SPIKE_L, 0],
  [-0.95, 0.1],
  [0.95, 0.1],
  [SPIKE_R, 0],
  [0.95, -0.1],
  [-0.95, -0.1],
]
export const SPIKE_LINE = [[SPIKE_L, 0], [SPIKE_R, 0]]

const deg = (d) => (d * Math.PI) / 180

/** Arcos finos alrededor del anillo: radio y ángulos (en grados, 0 = derecha, sentido antihorario). */
export const ARCS = [
  { r: 320 * K, from: 90, to: 128, nodes: true }, // arriba a la izquierda
  { r: 325 * K, from: 148, to: 181, nodes: true }, // izquierda
  { r: 330 * K, from: -90, to: -1, nodes: true }, // derecha y abajo
  { r: 255 * K, from: 62, to: 118, nodes: false }, // arco interior de arriba
  { r: 262 * K, from: 236, to: 300, nodes: false }, // arco interior de abajo
].map((a) => ({ ...a, from: deg(a.from), to: deg(a.to) }))

/** Grupos de nodos conectados a los costados del anillo (como en el logo). */
const CLUSTERS_PX = [
  {
    points: [
      [682, 162],
      [720, 210],
      [768, 202],
      [708, 272],
      [690, 305],
      [726, 346],
      [757, 378],
    ],
    links: [
      [0, 1],
      [1, 2],
      [1, 3],
      [2, 3],
      [3, 4],
      [3, 5],
      [5, 6],
    ],
  },
  {
    points: [
      [268, 532],
      [298, 560],
      [343, 520],
      [285, 605],
      [330, 630],
      [262, 690],
      [335, 690],
    ],
    links: [
      [0, 1],
      [1, 2],
      [1, 3],
      [1, 4],
      [3, 5],
      [4, 6],
      [5, 6],
    ],
  },
]
export const CLUSTERS = CLUSTERS_PX.map((c) => ({ points: c.points.map(([x, y]) => fromPx(x, y)), links: c.links }))
