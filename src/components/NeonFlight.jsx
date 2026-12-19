import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Canvas, useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { EMBLEM_STROKES, buildNetwork, smoothstep, lerp, clamp } from '../lib/network'

/**
 * Inicio en 3D: la cámara vuela entre niebla de neón hacia el emblema del logo,
 * lo atraviesa y sale a un espacio oscuro con la red de nodos y una malla de puntos.
 * `progress` (0 → 1) es el avance del scroll del inicio.
 */

const INK = '#05060a'
const CYAN = new THREE.Color('#3ad8ff')
const VIOLET = new THREE.Color('#7b5cff')
const MAGENTA = new THREE.Color('#ff3fa4')
const FOV = 45
const TAN = Math.tan(((FOV / 2) * Math.PI) / 180)

function gradientAt(t, out) {
  return t < 0.5 ? out.copy(CYAN).lerp(VIOLET, t * 2) : out.copy(VIOLET).lerp(MAGENTA, (t - 0.5) * 2)
}

// Números al azar siempre iguales, para que la escena se vea igual en cada visita
function seeded(seed) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
}

/** Recorrido de la cámara en Z según el avance del scroll (tramos lineales, el suavizado lo da el damping). */
function cameraZ(p, start) {
  const keys = [
    [0, start],
    [0.42, 3.4],
    [0.62, -7],
    [1, -17],
  ]
  for (let k = 1; k < keys.length; k++) {
    if (p <= keys[k][0]) {
      const [p0, z0] = keys[k - 1]
      const [p1, z1] = keys[k]
      return lerp(z0, z1, (p - p0) / (p1 - p0))
    }
  }
  return keys[keys.length - 1][1]
}

// Textura suave para la niebla y los puntos
function makeFogTexture() {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  const rand = seeded(7)
  // Varias manchas suaves superpuestas dan una forma de nube irregular
  for (let i = 0; i < 16; i++) {
    const x = size * (0.3 + rand() * 0.4)
    const y = size * (0.3 + rand() * 0.4)
    const r = size * (0.15 + rand() * 0.2)
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, 'rgba(255,255,255,0.22)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, size, size)
  }
  // Bordes que se desvanecen para que no se note el cuadrado
  ctx.globalCompositeOperation = 'destination-in'
  const mask = ctx.createRadialGradient(size / 2, size / 2, size * 0.15, size / 2, size / 2, size / 2)
  mask.addColorStop(0, 'rgba(0,0,0,1)')
  mask.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = mask
  ctx.fillRect(0, 0, size, size)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function makeDotTexture() {
  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.3, 'rgba(255,255,255,0.8)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }

/* ───────────── Emblema: tubos de neón siguiendo los trazos del logo ───────────── */

function useEmblemGeometry() {
  return useMemo(() => {
    const parts = EMBLEM_STROKES.map((s) =>
      s.type === 'ring'
        ? new THREE.TorusGeometry(s.r, 0.075, 12, 180)
        : new THREE.TubeGeometry(
            new THREE.LineCurve3(new THREE.Vector3(s.a[0], s.a[1], 0), new THREE.Vector3(s.b[0], s.b[1], 0)),
            1,
            0.058,
            10,
            false,
          ),
    )
    const geo = mergeGeometries(parts)
    parts.forEach((p) => p.dispose())
    // Color por posición: cian a la izquierda, violeta al centro, magenta a la derecha
    const pos = geo.attributes.position
    const colors = new Float32Array(pos.count * 3)
    const c = new THREE.Color()
    for (let i = 0; i < pos.count; i++) gradientAt(clamp((pos.getX(i) + 2.4) / 4.8, 0, 1), c).toArray(colors, i * 3)
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    return geo
  }, [])
}

// Puntas de los trazos: nodos brillantes, como la red del logo
const JOINTS = (() => {
  const seen = new Map()
  for (const s of EMBLEM_STROKES) {
    if (s.type !== 'line') continue
    for (const [x, y] of [s.a, s.b]) seen.set(`${x},${y}`, [x, y])
  }
  return [...seen.values()]
})()

function Emblem({ state }) {
  const group = useRef()
  const tubes = useRef()
  const joints = useRef()
  const geometry = useEmblemGeometry()

  useLayoutEffect(() => {
    const m = new THREE.Matrix4()
    const c = new THREE.Color()
    JOINTS.forEach(([x, y], i) => {
      joints.current.setMatrixAt(i, m.makeTranslation(x, y, 0))
      joints.current.setColorAt(i, gradientAt(clamp((x + 2.4) / 4.8, 0, 1), c).lerp(new THREE.Color('#ffffff'), 0.45))
    })
    joints.current.instanceMatrix.needsUpdate = true
    joints.current.instanceColor.needsUpdate = true
  }, [])

  useFrame((_, delta) => {
    const { p, t, pointer, camZ } = state.current
    const g = group.current
    // Se mece suave, mira un poco hacia el mouse y gira al acercarse
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, Math.sin(t * 0.35) * 0.16 + pointer.x * 0.28, 3, delta)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -pointer.y * 0.16, 3, delta)
    g.rotation.z = smoothstep(0.15, 0.6, p) * -0.5
    // Al inicio queda pequeño sobre el título; al bajar crece y se centra
    const grow = smoothstep(0.02, 0.28, p)
    g.position.y = lerp(3, 0.6, grow)
    g.scale.setScalar(lerp(0.62, 1, grow))
    // Se desvanece cuando la cámara lo atraviesa
    // Un poco más tenue al inicio; brilla al acercarse
    const fade = smoothstep(0.15, 1.6, camZ) * lerp(0.8, 1, smoothstep(0, 0.16, p))
    tubes.current.material.opacity = fade
    joints.current.material.opacity = fade
    g.visible = fade > 0.001
  })

  return (
    <group ref={group} position={[0, 3, 0]} scale={0.62}>
      <mesh ref={tubes} geometry={geometry}>
        <meshBasicMaterial vertexColors color={[1.05, 1.05, 1.05]} {...additive} />
      </mesh>
      <instancedMesh ref={joints} args={[null, null, JOINTS.length]}>
        <sphereGeometry args={[0.12, 16, 12]} />
        <meshBasicMaterial color={[1.3, 1.3, 1.3]} {...additive} />
      </instancedMesh>
    </group>
  )
}

/* ───────────── Niebla de neón: capas de nubes que la cámara atraviesa ───────────── */

function Fog({ count, state }) {
  const mesh = useRef()
  const texture = useMemo(() => makeFogTexture(), [])
  const clouds = useMemo(() => {
    const rand = seeded(23)
    const palette = [VIOLET, VIOLET, CYAN, MAGENTA]
    return Array.from({ length: count }, (_, i) => {
      const z = lerp(12, -6, i / (count - 1)) + (rand() - 0.5) * 1.5
      // Delante del emblema, las nubes se abren hacia los lados para no tapar el centro
      const side = rand() < 0.5 ? -1 : 1
      const spread = z > 1 ? 2.2 + rand() * 9 : rand() * 11
      return {
        x: side * spread,
        y: (rand() * 2 - 1) * 5 - 0.6,
        z,
        scale: 5 + rand() * 8,
        rot: rand() * Math.PI * 2,
        spin: (rand() - 0.5) * 0.06,
        drift: 0.2 + rand() * 0.5,
        phase: rand() * Math.PI * 2,
        color: palette[Math.floor(rand() * palette.length)].clone().multiplyScalar(0.06 + rand() * 0.07),
      }
    })
  }, [count])

  const tmp = useMemo(() => ({ m: new THREE.Matrix4(), q: new THREE.Quaternion(), s: new THREE.Vector3(), v: new THREE.Vector3(), c: new THREE.Color(), z: new THREE.Vector3(0, 0, 1) }), [])

  const layout = (camZ, t) => {
    clouds.forEach((cl, i) => {
      const ahead = camZ - cl.z // distancia por delante de la cámara
      // Se apagan al llegar a la cámara (no tapan la pantalla) y a lo lejos
      const fade = smoothstep(0.4, 3.5, ahead) * (1 - smoothstep(18, 26, ahead))
      tmp.v.set(cl.x + Math.sin(t * 0.15 * cl.drift + cl.phase) * 0.6, cl.y + Math.cos(t * 0.1 * cl.drift + cl.phase) * 0.25, cl.z)
      tmp.q.setFromAxisAngle(tmp.z, cl.rot + t * cl.spin)
      tmp.s.setScalar(cl.scale)
      mesh.current.setMatrixAt(i, tmp.m.compose(tmp.v, tmp.q, tmp.s))
      mesh.current.setColorAt(i, tmp.c.copy(cl.color).multiplyScalar(fade))
    })
    mesh.current.instanceMatrix.needsUpdate = true
    mesh.current.instanceColor.needsUpdate = true
  }

  useLayoutEffect(() => layout(state.current.camZ, 0))
  useFrame(() => layout(state.current.camZ, state.current.t))

  return (
    <instancedMesh ref={mesh} args={[null, null, count]} frustumCulled={false}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={texture} {...additive} />
    </instancedMesh>
  )
}

/* ───────────── Espacio oscuro: red de nodos y malla de puntos ───────────── */

function DeepSpace({ state, isMobile }) {
  const net = useRef()
  const mats = useRef([])
  const dot = useMemo(() => makeDotTexture(), [])

  // La red del logo, flotando al fondo
  const network = useMemo(() => {
    const data = buildNetwork(isMobile ? 90 : 150)
    const positions = new Float32Array(data.count * 3)
    data.starts.forEach((v, i) => positions.set([v.x, v.y, v.z], i * 3))
    const lines = new Float32Array(data.netPairs.length * 3)
    const lineColors = new Float32Array(data.netPairs.length * 3)
    data.netPairs.forEach((idx, k) => {
      lines.set(positions.subarray(idx * 3, idx * 3 + 3), k * 3)
      lineColors.set(data.startColors.subarray(idx * 3, idx * 3 + 3), k * 3)
    })
    return { positions, colors: data.startColors, lines, lineColors }
  }, [isMobile])

  // Malla de puntos en el "suelo"
  const grid = useMemo(() => {
    const step = isMobile ? 1.1 : 0.8
    const pts = []
    for (let x = -20; x <= 20; x += step) for (let z = -6; z >= -56; z -= step) pts.push(x, -3.2, z)
    return new Float32Array(pts)
  }, [isMobile])

  useFrame((_, delta) => {
    const { p } = state.current
    net.current.rotation.y += delta * 0.06
    net.current.rotation.x = Math.sin(state.current.t * 0.2) * 0.1
    const show = smoothstep(0.42, 0.7, p)
    const [gridMat, pointsMat, linesMat] = mats.current
    gridMat.opacity = 0.55 * show
    pointsMat.opacity = show
    linesMat.opacity = 0.45 * show
  })

  const setMat = (i) => (m) => (mats.current[i] = m)

  return (
    <group>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[grid, 3]} />
        </bufferGeometry>
        <pointsMaterial ref={setMat(0)} map={dot} color={CYAN} size={0.09} sizeAttenuation opacity={0} {...additive} />
      </points>
      <group ref={net} position={[0, 0.6, -28]} scale={1.35}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[network.positions, 3]} />
            <bufferAttribute attach="attributes-color" args={[network.colors, 3]} />
          </bufferGeometry>
          <pointsMaterial ref={setMat(1)} map={dot} vertexColors size={0.16} sizeAttenuation opacity={0} {...additive} />
        </points>
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[network.lines, 3]} />
            <bufferAttribute attach="attributes-color" args={[network.lineColors, 3]} />
          </bufferGeometry>
          <lineBasicMaterial ref={setMat(2)} vertexColors opacity={0} {...additive} />
        </lineSegments>
      </group>
    </group>
  )
}

/* ───────────── Cámara y estado compartido ───────────── */

function Flight({ progress, animate, isMobile }) {
  // Estado que leen todas las piezas en cada cuadro (sin re-renderizar React)
  const state = useRef({ p: 0, t: 0, camZ: 13, pointer: { x: 0, y: 0 } })

  useFrame((three, delta) => {
    const s = state.current
    const cam = three.camera
    if (animate) {
      s.t += delta
      s.p = THREE.MathUtils.damp(s.p, progress.current, 4, delta)
      s.pointer.x = THREE.MathUtils.damp(s.pointer.x, three.pointer.x, 2.5, delta)
      s.pointer.y = THREE.MathUtils.damp(s.pointer.y, three.pointer.y, 2.5, delta)
    }
    // En pantallas angostas la cámara empieza más lejos para que el emblema entre completo
    const aspect = three.size.width / three.size.height
    const start = Math.max(15, 3.3 / (TAN * aspect))
    s.camZ = cameraZ(s.p, start)
    const sway = 1 - smoothstep(0.35, 0.6, s.p) * 0.5
    cam.position.set(s.pointer.x * 0.5 * sway, 0.15 + s.pointer.y * 0.3 * sway, s.camZ)
    cam.lookAt(cam.position.x * 0.2, 0.15 - smoothstep(0.5, 0.9, s.p) * 0.6, s.camZ - 10)
  })

  return (
    <>
      <Fog count={isMobile ? 30 : 64} state={state} />
      <Emblem state={state} />
      <DeepSpace state={state} isMobile={isMobile} />
    </>
  )
}

export default function NeonFlight({ progress, active, reducedMotion, isMobile }) {
  const frameloop = reducedMotion ? 'demand' : active ? 'always' : 'never'
  return (
    <Canvas
      frameloop={frameloop}
      dpr={[1, isMobile ? 1.25 : 1.75]}
      camera={{ position: [0, 0.15, 13], fov: FOV, near: 0.1, far: 80 }}
      gl={{ antialias: false, powerPreference: 'high-performance' }}
      aria-hidden="true"
    >
      <color attach="background" args={[INK]} />
      <fog attach="fog" args={[INK, 12, 38]} />
      <Flight progress={progress} animate={!reducedMotion} isMobile={isMobile} />
      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur luminanceThreshold={0.28} intensity={isMobile ? 0.85 : 1.15} radius={0.7} />
      </EffectComposer>
    </Canvas>
  )
}
