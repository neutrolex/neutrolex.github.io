import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/**
 * Efectos de ambiente para toda la página:
 * - luz que sigue al cursor y bordes que se iluminan (.spotlight)
 * - botones magnéticos ([data-magnetic])
 * - títulos que se revelan al aparecer (.reveal-title)
 * - grano de película
 * Se monta al final de App para que sus ScrollTriggers se creen después de los demás.
 */
export default function Ambient({ reducedMotion }) {
  const glow = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion) return
      const cleanups = []

      // Títulos: se revelan de abajo hacia arriba la primera vez que aparecen
      const titles = gsap.utils.toArray('.reveal-title')
      gsap.set(titles, { clipPath: 'inset(0 0 100% 0)', y: 40 })
      ScrollTrigger.batch(titles, {
        start: 'top 88%',
        once: true,
        onEnter: (els) => gsap.to(els, { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 1, ease: 'power4.out', stagger: 0.1 }),
      })

      // Lo que sigue solo tiene sentido con mouse
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

      const moveX = gsap.quickTo(glow.current, 'x', { duration: 0.6, ease: 'power3' })
      const moveY = gsap.quickTo(glow.current, 'y', { duration: 0.6, ease: 'power3' })
      const onMove = (e) => {
        glow.current.style.opacity = 1
        moveX(e.clientX)
        moveY(e.clientY)
        const card = e.target.closest?.('.spotlight')
        if (card) {
          const r = card.getBoundingClientRect()
          card.style.setProperty('--mx', `${e.clientX - r.left}px`)
          card.style.setProperty('--my', `${e.clientY - r.top}px`)
        }
      }
      const onLeave = () => (glow.current.style.opacity = 0)
      window.addEventListener('pointermove', onMove, { passive: true })
      document.documentElement.addEventListener('pointerleave', onLeave)
      cleanups.push(() => {
        window.removeEventListener('pointermove', onMove)
        document.documentElement.removeEventListener('pointerleave', onLeave)
      })

      // Botones magnéticos: se acercan un poco al cursor
      gsap.utils.toArray('[data-magnetic]').forEach((el) => {
        const toX = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' })
        const toY = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' })
        const move = (e) => {
          const r = el.getBoundingClientRect()
          toX((e.clientX - (r.left + r.width / 2)) * 0.3)
          toY((e.clientY - (r.top + r.height / 2)) * 0.35)
        }
        const reset = () => {
          toX(0)
          toY(0)
        }
        el.addEventListener('pointermove', move)
        el.addEventListener('pointerleave', reset)
        cleanups.push(() => {
          el.removeEventListener('pointermove', move)
          el.removeEventListener('pointerleave', reset)
        })
      })

      return () => cleanups.forEach((fn) => fn())
    },
    { dependencies: [reducedMotion] },
  )

  return (
    <>
      <div ref={glow} className="cursor-glow" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
    </>
  )
}
