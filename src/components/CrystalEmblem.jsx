import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { RING_R, N_OUTLINE, SPIKE_OUTLINE, ARCS, CLUSTERS } from '../lib/emblem'
import { smoothstep, lerp, clamp } from '../lib/network'

/**
 * El emblema del logo en 3D: N de cristal facetado con bordes de neón, destello horizontal,
 * anillo con arcos finos y grupos de nodos. Lee el estado del vuelo (avance, mouse, cámara).
 */

const CYAN = new THREE.Color('#3ad8ff')
const VIOLET = new THREE.Color('#7b5cff')
const MAGENTA = new THREE.Color('#ff3fa4')
const WIDTH = 4.8

// Cian a la izquierda → violeta al centro → magenta a la derecha, como el logo
function gradientAt(x, out) {
  const t = clamp((x + WIDTH / 2) / WIDTH, 0, 1)
  return t < 0.5 ? out.copy(CYAN).lerp(VIOLET, t * 2) : out.copy(VIOLET).lerp(MAGENTA, (t - 0.5) * 2)
}

function paintByX(geometry, brightness = 1) {
  const pos = geometry.attributes.position
  const colors = new Float32Array(pos.count * 3)
  const c = new THREE.Color()
  for (let i = 0; i < pos.count; i++) gradientAt(pos.getX(i), c).multiplyScalar(brightness).toArray(colors, i * 3)
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  return geometry
}

const shapeFrom = (points) => {
  const shape = new THREE.Shape()
  points.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)))
  shape.closePath()
  return shape
}

/** Pieza de cristal: caras facetadas (bisel plano) y aristas que brillan. */
function useCrystal(outline, depth, bevel) {
  return useMemo(() => {
    const body = new THREE.ExtrudeGeometry(shapeFrom(outline), {
      depth,
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: 1, // un solo segmento = facetas planas, como un cristal tallado
      curveSegments: 1,
    })
    body.translate(0, 0, -depth / 2)
    body.computeVertexNormals()
    paintByX(body)
    const edges = paintByX(new THREE.EdgesGeometry(body, 20), 1.9)
    return { body, edges }
  }, [outline, depth, bevel])
}

const glow = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }

export default function CrystalEmblem({ state }) {
  const group = useRef()
  const nodes = useRef()
  const fadeables = useRef(new Map()) // material → opacidad máxima
  const fade = (max) => (m) => m && fadeables.current.set(m, max)

  const n = useCrystal(N_OUTLINE, 0.26, 0.13)
  const spike = useCrystal(SPIKE_OUTLINE, 0.05, 0.035)

  // Anillo principal y arcos finos
  const ring = useMemo(() => paintByX(new THREE.TorusGeometry(RING_R, 0.045, 10, 200), 1.05), [])
  const arcs = useMemo(
    () =>
      ARCS.map((a) => {
        const g = new THREE.TorusGeometry(a.r, a.nodes ? 0.014 : 0.01, 6, 96, a.to - a.from)
        g.rotateZ(a.from)
        return paintByX(g, a.nodes ? 0.9 : 0.55)
      }),
    [],
  )

  // Nodos: puntas de los arcos y grupos conectados
  const { nodePoints, clusterLines } = useMemo(() => {
    const pts = []
    ARCS.filter((a) => a.nodes).forEach((a) => {
      for (const ang of [a.from, a.to]) pts.push([Math.cos(ang) * a.r, Math.sin(ang) * a.r, 0.02])
    })
    const segs = []
    CLUSTERS.forEach((c) => {
      c.points.forEach(([x, y]) => pts.push([x, y, 0.02]))
      c.links.forEach(([a, b]) => segs.push(...c.points[a], 0.02, ...c.points[b], 0.02))
    })
    const lines = paintByX(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(segs, 3)), 0.8)
    return { nodePoints: pts, clusterLines: lines }
  }, [])

  useLayoutEffect(() => {
    const m = new THREE.Matrix4()
    const c = new THREE.Color()
    nodePoints.forEach(([x, y, z], i) => {
      nodes.current.setMatrixAt(i, m.makeTranslation(x, y, z))
      nodes.current.setColorAt(i, gradientAt(x, c).lerp(new THREE.Color('#ffffff'), 0.35).multiplyScalar(1.3))
    })
    nodes.current.instanceMatrix.needsUpdate = true
    nodes.current.instanceColor.needsUpdate = true
  }, [nodePoints])

  useFrame((_, delta) => {
    const { p, t, pointer, camZ } = state.current
    const g = group.current
    // Se mece suave, mira un poco hacia el mouse y gira al acercarse
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, Math.sin(t * 0.35) * 0.2 + pointer.x * 0.3, 3, delta)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -pointer.y * 0.18, 3, delta)
    g.rotation.z = smoothstep(0.15, 0.6, p) * -0.45
    // Al inicio queda pequeño sobre el título; al bajar crece y se centra
    const grow = smoothstep(0.02, 0.28, p)
    g.position.y = lerp(3, 0.6, grow)
    g.scale.setScalar(lerp(0.62, 1, grow))
    // Se desvanece cuando la cámara lo atraviesa
    const f = smoothstep(0.15, 1.6, camZ) * lerp(0.85, 1, smoothstep(0, 0.16, p))
    for (const [mat, max] of fadeables.current) mat.opacity = max * f
    g.visible = f > 0.001
  })

  return (
    <group ref={group} position={[0, 3, 0]} scale={0.62}>
      {/* Luces de colores que dan el brillo del cristal (solo afectan a la N y al destello) */}
      <directionalLight position={[-3, 4, 6]} intensity={2.4} color="#d6f3ff" />
      <pointLight position={[-2.6, 0.6, 2.6]} color={CYAN} intensity={30} distance={14} />
      <pointLight position={[2.6, -1.2, 2.6]} color={MAGENTA} intensity={30} distance={14} />
      <ambientLight intensity={0.35} />

      {/* Destello horizontal (detrás de la N) */}
      <group position={[0, 0, -0.08]}>
        <mesh geometry={spike.body}>
          <meshStandardMaterial ref={fade(0.85)} vertexColors flatShading metalness={0.35} roughness={0.2} transparent polygonOffset polygonOffsetFactor={2} polygonOffsetUnits={2} />
        </mesh>
        <lineSegments geometry={spike.edges}>
          <lineBasicMaterial ref={fade(1)} vertexColors {...glow} />
        </lineSegments>
      </group>

      {/* N de cristal */}
      <mesh geometry={n.body}>
        <meshStandardMaterial ref={fade(0.85)} vertexColors flatShading metalness={0.35} roughness={0.18} transparent polygonOffset polygonOffsetFactor={2} polygonOffsetUnits={2} />
      </mesh>
      <lineSegments geometry={n.edges}>
        <lineBasicMaterial ref={fade(1)} vertexColors {...glow} />
      </lineSegments>

      {/* Anillo, arcos y nodos */}
      <mesh geometry={ring}>
        <meshBasicMaterial ref={fade(1)} vertexColors {...glow} />
      </mesh>
      {arcs.map((g, i) => (
        <mesh key={i} geometry={g}>
          <meshBasicMaterial ref={fade(1)} vertexColors {...glow} />
        </mesh>
      ))}
      <lineSegments geometry={clusterLines}>
        <lineBasicMaterial ref={fade(0.7)} vertexColors {...glow} />
      </lineSegments>
      <instancedMesh ref={nodes} args={[null, null, nodePoints.length]}>
        <sphereGeometry args={[0.055, 12, 10]} />
        <meshBasicMaterial ref={fade(1)} {...glow} />
      </instancedMesh>
    </group>
  )
}
