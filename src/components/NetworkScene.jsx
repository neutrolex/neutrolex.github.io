import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'

// Colores del logo: cian → violeta → magenta (de izquierda a derecha, como en el anillo)
const CYAN = new THREE.Color('#3ad8ff')
const VIOLET = new THREE.Color('#7b5cff')
const MAGENTA = new THREE.Color('#ff3fa4')

function gradientAt(t, out) {
  return t < 0.5 ? out.copy(CYAN).lerp(VIOLET, t * 2) : out.copy(VIOLET).lerp(MAGENTA, (t - 0.5) * 2)
}

const smoothstep = (a, b, x) => {
  const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}

/**
 * Trazos del emblema del logo (anillo, N, triángulo y barra), medidos sobre la imagen
 * y pasados a unidades 3D. Radio del anillo = 2.3.
 */
const EMBLEM_STROKES = [
  { type: 'ring', r: 2.3 },
  { type: 'line', a: [-0.78, -1.52], b: [-0.78, 1.29] }, // N: palo izquierdo
  { type: 'line', a: [-0.78, 1.29], b: [0.79, -1.52] }, // N: diagonal
  { type: 'line', a: [0.79, -1.52], b: [0.79, 1.29] }, // N: palo derecho
  { type: 'line', a: [-1.33, -1.04], b: [0, 1.55] }, // triángulo izquierdo
  { type: 'line', a: [0, 1.55], b: [1.37, -1.12] }, // triángulo derecho
  { type: 'line', a: [-1.69, -0.23], b: [1.7, -0.23] }, // barra horizontal
]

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
        targets.push(new THREE.Vector3(Math.cos(ang) * s.r, Math.sin(ang) * s.r, 0))
      } else {
        const t = n === 1 ? 0 : i / (n - 1)
        targets.push(new THREE.Vector3(THREE.MathUtils.lerp(s.a[0], s.b[0], t), THREE.MathUtils.lerp(s.a[1], s.b[1], t), 0.05))
      }
      if (i > 0) pairs.push(start + i - 1, start + i)
    }
    if (s.type === 'ring') pairs.push(start + n - 1, start)
    used += n
  })
  return { targets, pairs }
}

/** Arma la red inicial (cáscara alrededor del centro) y el emblema al que viajan los puntos. */
function buildNetwork(count) {
  let seed = 11
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646

  const starts = []
  for (let i = 0; i < count; i++) {
    const u = rand() * 2 - 1
    const theta = rand() * Math.PI * 2
    const r = 2.7 + rand() * 1.9
    const s = Math.sqrt(1 - u * u)
    starts.push(new THREE.Vector3(r * s * Math.cos(theta) * 1.25, r * u * 0.78, r * s * Math.sin(theta) * 0.55))
  }

  // Líneas de la red: vecinos cercanos, máximo 3 por punto
  const netPairs = []
  const links = new Array(count).fill(0)
  for (let i = 0; i < count; i++) {
    for (let j = i + 1; j < count; j++) {
      if (links[i] >= 3 || links[j] >= 3) continue
      if (starts[i].distanceTo(starts[j]) < 1.45) {
        links[i]++
        links[j]++
        netPairs.push(i, j)
      }
    }
  }

  const { targets, pairs: emblemPairs } = sampleEmblem(count)
  const delays = starts.map(() => rand() * 0.35)

  const c = new THREE.Color()
  const colorsFrom = (vs, out) => vs.forEach((v, i) => gradientAt(THREE.MathUtils.clamp((v.x + 4.5) / 9, 0, 1), c).toArray(out, i * 3))
  const startColors = new Float32Array(count * 3)
  const targetColors = new Float32Array(count * 3)
  colorsFrom(starts, startColors)
  colorsFrom(targets, targetColors)

  return { starts, targets, delays, netPairs, emblemPairs, startColors, targetColors }
}

// Copia las posiciones y colores de cada par de puntos a los buffers de líneas
function writePairs(buffers, pairs, out, outColors, dim) {
  for (let k = 0; k < pairs.length; k++) {
    const i = pairs[k] * 3
    out[k * 3] = buffers.positions[i]
    out[k * 3 + 1] = buffers.positions[i + 1]
    out[k * 3 + 2] = buffers.positions[i + 2]
    outColors[k * 3] = buffers.colors[i] * dim
    outColors[k * 3 + 1] = buffers.colors[i + 1] * dim
    outColors[k * 3 + 2] = buffers.colors[i + 2] * dim
  }
}

function Network({ count, progress, animate }) {
  const group = useRef()
  const data = useMemo(() => buildNetwork(count), [count])
  const dot = useMemo(() => makeDotTexture(), [])
  const angle = useRef(0)

  // Buffers que se reescriben en cada cuadro
  const buffers = useMemo(() => {
    const positions = new Float32Array(count * 3)
    data.starts.forEach((v, i) => v.toArray(positions, i * 3))
    const b = {
      positions,
      colors: data.startColors.slice(),
      net: new Float32Array(data.netPairs.length * 3),
      netColors: new Float32Array(data.netPairs.length * 3),
      emblem: new Float32Array(data.emblemPairs.length * 3),
      emblemColors: new Float32Array(data.emblemPairs.length * 3),
    }
    // Primera escritura (sirve también para el modo sin animaciones)
    writePairs(b, data.netPairs, b.net, b.netColors, 0.7)
    writePairs(b, data.emblemPairs, b.emblem, b.emblemColors, 1)
    return b
  }, [count, data])

  const refs = { points: useRef(), net: useRef(), emblem: useRef(), netMat: useRef(), emblemMat: useRef() }

  const tmp = new THREE.Vector3()

  useFrame((state, delta) => {
    if (!animate) return
    const p = progress.current
    const m = smoothstep(0.12, 0.72, p) // cuánto se ha formado el emblema
    angle.current += delta * 0.05 * (1 - m)
    const cos = Math.cos(angle.current)
    const sin = Math.sin(angle.current)
    // El emblema se achica en pantallas angostas para que entre completo
    const fit = Math.min(1, (state.viewport.width * 0.82) / 4.8)

    for (let i = 0; i < count; i++) {
      const s = data.starts[i]
      const t = data.targets[i]
      const local = smoothstep(data.delays[i], data.delays[i] + 0.65, m)
      // Posición de la red girando, y luego viaje hacia su lugar en el emblema
      tmp.set(s.x * cos + s.z * sin, s.y, -s.x * sin + s.z * cos)
      tmp.lerp({ x: t.x * fit, y: t.y * fit, z: t.z }, local)
      tmp.toArray(buffers.positions, i * 3)
      for (let c = 0; c < 3; c++) {
        buffers.colors[i * 3 + c] = THREE.MathUtils.lerp(data.startColors[i * 3 + c], data.targetColors[i * 3 + c], local)
      }
    }
    writePairs(buffers, data.netPairs, buffers.net, buffers.netColors, 0.7)
    writePairs(buffers, data.emblemPairs, buffers.emblem, buffers.emblemColors, 1)

    refs.points.current.attributes.position.needsUpdate = true
    refs.points.current.attributes.color.needsUpdate = true
    for (const g of [refs.net.current, refs.emblem.current]) {
      g.attributes.position.needsUpdate = true
      g.attributes.color.needsUpdate = true
    }
    refs.netMat.current.opacity = 0.5 * (1 - m)
    refs.emblemMat.current.opacity = 0.95 * smoothstep(0.55, 1, m)

    // Inclinación que sigue al mouse (más suave cuando el emblema está formado)
    const tilt = 1 - m * 0.6
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -state.pointer.y * 0.22 * tilt, 3, delta)
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, state.pointer.x * 0.35 * tilt, 3, delta)
  })

  const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry ref={refs.net}>
          <bufferAttribute attach="attributes-position" args={[buffers.net, 3]} />
          <bufferAttribute attach="attributes-color" args={[buffers.netColors, 3]} />
        </bufferGeometry>
        <lineBasicMaterial ref={refs.netMat} vertexColors opacity={0.5} {...additive} />
      </lineSegments>
      <lineSegments>
        <bufferGeometry ref={refs.emblem}>
          <bufferAttribute attach="attributes-position" args={[buffers.emblem, 3]} />
          <bufferAttribute attach="attributes-color" args={[buffers.emblemColors, 3]} />
        </bufferGeometry>
        <lineBasicMaterial ref={refs.emblemMat} vertexColors opacity={0} {...additive} />
      </lineSegments>
      <points>
        <bufferGeometry ref={refs.points}>
          <bufferAttribute attach="attributes-position" args={[buffers.positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[buffers.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial vertexColors map={dot} size={0.11} sizeAttenuation {...additive} />
      </points>
    </group>
  )
}

// Punto redondo y suave para las partículas
function makeDotTexture() {
  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.3, 'rgba(255,255,255,0.85)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

export default function NetworkScene({ progress, active, reducedMotion, isMobile }) {
  const frameloop = reducedMotion ? 'demand' : active ? 'always' : 'never'
  return (
    <Canvas
      frameloop={frameloop}
      dpr={[1, isMobile ? 1.5 : 2]}
      camera={{ position: [0, 0, 9], fov: 45 }}
      gl={{ antialias: false, powerPreference: 'high-performance' }}
      aria-hidden="true"
    >
      <color attach="background" args={['#05060a']} />
      <Network count={isMobile ? 110 : 180} progress={progress} animate={!reducedMotion} />
      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur luminanceThreshold={0.15} intensity={isMobile ? 0.9 : 1.25} radius={0.72} />
      </EffectComposer>
    </Canvas>
  )
}
