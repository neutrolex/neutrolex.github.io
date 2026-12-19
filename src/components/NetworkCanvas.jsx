import { useEffect, useRef } from 'react'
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

const TAN = Math.tan(((CAMERA_FOV / 2) * Math.PI) / 180)
const rgba = (colors, i, a) =>
  `rgba(${(colors[i * 3] * 255) | 0},${(colors[i * 3 + 1] * 255) | 0},${(colors[i * 3 + 2] * 255) | 0},${a})`

/**
 * Respaldo de la red 3D dibujado con Canvas 2D, para navegadores que no pueden usar WebGL
 * (aceleración por hardware apagada, drivers viejos…). Misma red, mismo emblema al bajar,
 * misma perspectiva e inclinación con el mouse.
 */
export default function NetworkCanvas({ progress, active, reducedMotion, isMobile }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const count = particleCount(isMobile)
    const data = buildNetwork(count)
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const screen = new Float32Array(count * 3) // x, y y tamaño en pantalla
    const pointer = { x: 0, y: 0 }
    const tilt = { x: 0, y: 0 }
    let angle = 0
    let W = 0
    let H = 0
    let dpr = 1

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
      W = canvas.clientWidth * dpr
      H = canvas.clientHeight * dpr
      canvas.width = W
      canvas.height = H
    }

    const draw = (m) => {
      const fit = Math.min(1, (2 * CAMERA_Z * TAN * (W / H) * 0.82) / EMBLEM_WIDTH)
      updateNetwork(data, angle, m, fit, positions, colors)

      // Proyección en perspectiva, con la inclinación del mouse (como la cámara 3D)
      const f = H / 2 / TAN
      const cy = Math.cos(tilt.y)
      const sy = Math.sin(tilt.y)
      const cx = Math.cos(tilt.x)
      const sx = Math.sin(tilt.x)
      for (let i = 0; i < count; i++) {
        const x = positions[i * 3]
        const y = positions[i * 3 + 1]
        const z = positions[i * 3 + 2]
        const x1 = x * cy + z * sy
        const z1 = -x * sy + z * cy
        const y2 = y * cx - z1 * sx
        const z2 = y * sx + z1 * cx
        const depth = CAMERA_Z - z2
        screen[i * 3] = W / 2 + (x1 * f) / depth
        screen[i * 3 + 1] = H / 2 - (y2 * f) / depth
        screen[i * 3 + 2] = (POINT_SIZE * (H / 2)) / depth
      }

      ctx.globalCompositeOperation = 'source-over'
      ctx.fillStyle = '#05060a'
      ctx.fillRect(0, 0, W, H)
      ctx.globalCompositeOperation = 'lighter' // los brillos se suman, como en el 3D
      ctx.lineCap = 'round'

      const lines = (pairs, alpha, width) => {
        if (alpha < 0.01) return
        ctx.lineWidth = width * dpr
        for (let k = 0; k < pairs.length; k += 2) {
          const a = pairs[k]
          const b = pairs[k + 1]
          ctx.strokeStyle = rgba(colors, a, alpha)
          ctx.beginPath()
          ctx.moveTo(screen[a * 3], screen[a * 3 + 1])
          ctx.lineTo(screen[b * 3], screen[b * 3 + 1])
          ctx.stroke()
        }
      }
      lines(data.netPairs, netOpacity(m), 1)
      const em = emblemOpacity(m)
      lines(data.emblemPairs, em * 0.18, 6) // resplandor
      lines(data.emblemPairs, em, 1.4)

      // Puntos: halo suave + centro brillante
      for (let i = 0; i < count; i++) {
        const px = screen[i * 3]
        const py = screen[i * 3 + 1]
        const d = screen[i * 3 + 2]
        ctx.fillStyle = rgba(colors, i, 0.2)
        ctx.beginPath()
        ctx.arc(px, py, d * 1.5, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = rgba(colors, i, 1)
        ctx.beginPath()
        ctx.arc(px, py, Math.max(1, d * 0.28), 0, Math.PI * 2)
        ctx.fill()
      }
    }

    resize()
    const ro = new ResizeObserver(() => {
      resize()
      draw(morphAmount(progress.current))
    })
    ro.observe(canvas)

    // Sin animaciones o fuera de pantalla: un solo dibujo, sin bucle
    if (reducedMotion || !active) {
      draw(reducedMotion ? 0 : morphAmount(progress.current))
      return () => ro.disconnect()
    }

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1
      pointer.y = -(((e.clientY - r.top) / r.height) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    let raf = 0
    let last = performance.now()
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const m = morphAmount(progress.current)
      angle += dt * 0.05 * (1 - m)
      const k = 1 - Math.exp(-3 * dt)
      const t = 1 - m * 0.6
      tilt.x += (-pointer.y * 0.22 * t - tilt.x) * k
      tilt.y += (pointer.x * 0.35 * t - tilt.y) * k
      draw(m)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      ro.disconnect()
    }
  }, [active, reducedMotion, isMobile, progress])

  return <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />
}
