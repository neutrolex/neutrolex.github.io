import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Preview from './Previews'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/** El ejemplo empieza como un boceto de líneas y, al bajar, se convierte en el resultado terminado. */
export default function SketchReveal({ serviceId, level, color, reducedMotion }) {
  const root = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion) return
      const scrollTrigger = { trigger: root.current, start: 'top 82%', end: 'center 62%', scrub: 0.4 }
      gsap
        .timeline({ defaults: { ease: 'none', duration: 1 }, scrollTrigger })
        .fromTo('.sketch-final', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }, 0)
        .fromTo('.sketch-edge', { left: '0%' }, { left: '100%' }, 0)
        .to('.sketch-edge', { opacity: 0, duration: 0.08 }, 0.94)
    },
    { scope: root, dependencies: [reducedMotion], revertOnUpdate: true },
  )

  if (reducedMotion) return <Preview serviceId={serviceId} level={level} />

  return (
    <div ref={root} className="relative">
      <Preview serviceId={serviceId} level={level} sketch />
      <div className="sketch-final absolute inset-0">
        <Preview serviceId={serviceId} level={level} />
      </div>
      <span aria-hidden="true" className="sketch-edge absolute -inset-y-3 w-0.5" style={{ background: color }} />
    </div>
  )
}
