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

/** Genera la red: nodos en una cáscara alrededor del logo y líneas entre vecinos cercanos. */
function buildNetwork(count) {
  let seed = 11
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646

  const nodes = []
  for (let i = 0; i < count; i++) {
    const u = rand() * 2 - 1
    const theta = rand() * Math.PI * 2
    const r = 2.7 + rand() * 1.9
    const s = Math.sqrt(1 - u * u)
    nodes.push(new THREE.Vector3(r * s * Math.cos(theta) * 1.25, r * u * 0.78, r * s * Math.sin(theta) * 0.55))
  }

  const color = new THREE.Color()
  const colorFor = (v) => gradientAt(THREE.MathUtils.clamp((v.x + 5) / 10, 0, 1), color)

  const points = new Float32Array(count * 3)
  const pointColors = new Float32Array(count * 3)
  const hubs = []
  const hubColors = []
  nodes.forEach((v, i) => {
    v.toArray(points, i * 3)
    colorFor(v).toArray(pointColors, i * 3)
    if (i % 11 === 0) {
      hubs.push(v.x, v.y, v.z)
      hubColors.push(color.r, color.g, color.b)
    }
  })

  const linePos = []
  const lineColors = []
  const links = new Array(count).fill(0)
  for (let i = 0; i < count; i++) {
    for (let j = i + 1; j < count; j++) {
      if (links[i] >= 3 || links[j] >= 3) continue
      if (nodes[i].distanceTo(nodes[j]) < 1.45) {
        links[i]++
        links[j]++
        for (const v of [nodes[i], nodes[j]]) {
          linePos.push(v.x, v.y, v.z)
          colorFor(v)
          lineColors.push(color.r * 0.7, color.g * 0.7, color.b * 0.7)
        }
      }
    }
  }

  return {
    points,
    pointColors,
    hubs: new Float32Array(hubs),
    hubColors: new Float32Array(hubColors),
    linePos: new Float32Array(linePos),
    lineColors: new Float32Array(lineColors),
  }
}

function Network({ count, progress, animate }) {
  const outer = useRef()
  const inner = useRef()
  const data = useMemo(() => buildNetwork(count), [count])
  const dot = useMemo(() => makeDotTexture(), [])

  useFrame((state, delta) => {
    if (!animate) return
    const p = progress.current
    // Giro lento constante
    inner.current.rotation.y += delta * 0.05
    // Inclinación que sigue al mouse (suavizada)
    outer.current.rotation.x = THREE.MathUtils.damp(outer.current.rotation.x, -state.pointer.y * 0.22, 3, delta)
    outer.current.rotation.y = THREE.MathUtils.damp(outer.current.rotation.y, state.pointer.x * 0.35, 3, delta)
    // Al bajar con el scroll la red se acerca y se abre
    const scale = 1 + p * 0.9
    outer.current.scale.setScalar(THREE.MathUtils.damp(outer.current.scale.x, scale, 4, delta))
    outer.current.position.y = THREE.MathUtils.damp(outer.current.position.y, p * 1.6, 4, delta)
  })

  const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }

  return (
    <group ref={outer}>
      <group ref={inner}>
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[data.linePos, 3]} />
            <bufferAttribute attach="attributes-color" args={[data.lineColors, 3]} />
          </bufferGeometry>
          <lineBasicMaterial vertexColors opacity={0.5} {...additive} />
        </lineSegments>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[data.points, 3]} />
            <bufferAttribute attach="attributes-color" args={[data.pointColors, 3]} />
          </bufferGeometry>
          <pointsMaterial vertexColors map={dot} size={0.09} sizeAttenuation {...additive} />
        </points>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[data.hubs, 3]} />
            <bufferAttribute attach="attributes-color" args={[data.hubColors, 3]} />
          </bufferGeometry>
          <pointsMaterial vertexColors map={dot} size={0.26} sizeAttenuation {...additive} />
        </points>
      </group>
    </group>
  )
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
      <Network count={isMobile ? 90 : 170} progress={progress} animate={!reducedMotion} />
      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur luminanceThreshold={0.15} intensity={isMobile ? 0.9 : 1.25} radius={0.72} />
      </EffectComposer>
    </Canvas>
  )
}
