import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import {
  buildNetwork,
  updateNetwork,
  morphAmount,
  netOpacity,
  emblemOpacity,
  EMBLEM_WIDTH,
  CAMERA_Z,
  CAMERA_FOV,
  POINT_SIZE,
  particleCount,
} from '../lib/network'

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
    const b = {
      positions: new Float32Array(count * 3),
      colors: new Float32Array(count * 3),
      net: new Float32Array(data.netPairs.length * 3),
      netColors: new Float32Array(data.netPairs.length * 3),
      emblem: new Float32Array(data.emblemPairs.length * 3),
      emblemColors: new Float32Array(data.emblemPairs.length * 3),
    }
    // Primera escritura (sirve también para el modo sin animaciones)
    updateNetwork(data, 0, 0, 1, b.positions, b.colors)
    writePairs(b, data.netPairs, b.net, b.netColors, 0.7)
    writePairs(b, data.emblemPairs, b.emblem, b.emblemColors, 1)
    return b
  }, [count, data])

  const refs = { points: useRef(), net: useRef(), emblem: useRef(), netMat: useRef(), emblemMat: useRef() }

  useFrame((state, delta) => {
    if (!animate) return
    const m = morphAmount(progress.current) // cuánto se ha formado el emblema
    angle.current += delta * 0.05 * (1 - m)
    // El emblema se achica en pantallas angostas para que entre completo
    const fit = Math.min(1, (state.viewport.width * 0.82) / EMBLEM_WIDTH)

    updateNetwork(data, angle.current, m, fit, buffers.positions, buffers.colors)
    writePairs(buffers, data.netPairs, buffers.net, buffers.netColors, 0.7)
    writePairs(buffers, data.emblemPairs, buffers.emblem, buffers.emblemColors, 1)

    refs.points.current.attributes.position.needsUpdate = true
    refs.points.current.attributes.color.needsUpdate = true
    for (const g of [refs.net.current, refs.emblem.current]) {
      g.attributes.position.needsUpdate = true
      g.attributes.color.needsUpdate = true
    }
    refs.netMat.current.opacity = netOpacity(m)
    refs.emblemMat.current.opacity = emblemOpacity(m)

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
        <lineBasicMaterial ref={refs.netMat} vertexColors opacity={netOpacity(0)} {...additive} />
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
        <pointsMaterial vertexColors map={dot} size={POINT_SIZE} sizeAttenuation {...additive} />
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
      camera={{ position: [0, 0, CAMERA_Z], fov: CAMERA_FOV }}
      gl={{ antialias: false, powerPreference: 'high-performance' }}
      aria-hidden="true"
    >
      <color attach="background" args={['#05060a']} />
      <Network count={particleCount(isMobile)} progress={progress} animate={!reducedMotion} />
      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur luminanceThreshold={0.15} intensity={isMobile ? 0.9 : 1.25} radius={0.72} />
      </EffectComposer>
    </Canvas>
  )
}
