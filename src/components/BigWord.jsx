import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/**
 * Palabra gigante con contorno neón detrás de una sección.
 * Se desliza de lado más lento que el scroll y llena los costados de la pantalla.
 * Colocarla dentro de una sección con `relative overflow-hidden`.
 */
export default function BigWord({ children, className = '', reducedMotion, direction = -1 }) {
  const el = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion) return
      gsap.fromTo(
        el.current,
        { xPercent: direction < 0 ? 4 : -24 },
        {
          xPercent: direction < 0 ? -24 : 4,
          ease: 'none',
          scrollTrigger: { trigger: el.current.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    },
    { dependencies: [reducedMotion] },
  )

  return (
    <span
      ref={el}
      aria-hidden="true"
      className={`outline-text pointer-events-none absolute left-0 font-display text-[clamp(6rem,19vw,19rem)] leading-none font-extrabold whitespace-nowrap select-none ${className}`}
    >
      {children}
    </span>
  )
}
