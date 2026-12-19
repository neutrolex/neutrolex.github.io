import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import BigWord from './BigWord'
import { PROCESS } from '../data/content'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function Process({ reducedMotion }) {
  const root = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion) return
      // La línea de neón se dibuja con el scroll y va encendiendo cada paso
      const tl = gsap.timeline({
        scrollTrigger: { trigger: '.process-list', start: 'top 75%', end: 'bottom 55%', scrub: 0.6 },
      })
      tl.fromTo('.process-line', { scale: 0 }, { scale: 1, ease: 'none', duration: PROCESS.length })
      gsap.utils.toArray('.process-dot').forEach((dot, i) => {
        tl.fromTo(
          dot,
          { backgroundColor: '#0b0d18', borderColor: '#1c2036', color: '#9097b0' },
          { backgroundColor: '#ff3fa4', borderColor: '#ff3fa4', color: '#05060a', duration: 0.3 },
          i * 0.98,
        )
      })
    },
    { scope: root, dependencies: [reducedMotion] },
  )

  return (
    <section id="proceso" ref={root} className="relative overflow-hidden">
      <BigWord reducedMotion={reducedMotion} direction={1} className="top-8">
        PASO A PASO
      </BigWord>
      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
      <div className="max-w-2xl">
        <h2 className="reveal-title text-[clamp(1.9rem,4.6vw,3.6rem)] text-silver">Cómo trabajo</h2>
        <p className="mt-4 text-mist">Cuatro pasos, siempre con tu opinión en cada uno.</p>
      </div>

      <ol className="process-list relative mt-14 grid gap-10 md:grid-cols-4 md:gap-8">
        {/* Línea base + línea de neón (vertical en celular, horizontal en computadora) */}
        <span aria-hidden="true" className="absolute top-0 bottom-0 left-[1.4rem] w-px bg-line md:top-[1.4rem] md:right-0 md:bottom-auto md:left-0 md:h-px md:w-auto" />
        <span
          aria-hidden="true"
          className="process-line neon-gradient absolute top-0 bottom-0 left-[1.4rem] w-px origin-top md:top-[1.4rem] md:right-0 md:bottom-auto md:left-0 md:h-px md:w-auto md:origin-left"
        />
        {PROCESS.map((step, i) => (
          <li key={step.title} className="relative grid grid-cols-[auto_1fr] gap-5 md:block">
            <span className="process-dot relative z-10 grid size-[2.8rem] place-items-center rounded-full border border-magenta bg-magenta font-display text-sm font-bold text-ink">
              {i + 1}
            </span>
            <div className="md:mt-6">
              <h3 className="text-base text-silver sm:text-lg">{step.title}</h3>
              <p className="mt-2 text-mist">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
      </div>
    </section>
  )
}
