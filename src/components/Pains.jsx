import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { X, Check } from 'lucide-react'
import BigWord from './BigWord'
import { PAINS } from '../data/content'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function Pains({ reducedMotion }) {
  const root = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion) return
      // Cada tarjeta entra y luego "se resuelve": la solución se enciende después del problema
      ScrollTrigger.batch('.pain-card', {
        start: 'top 85%',
        once: true,
        onEnter: (cards) =>
          gsap
            .timeline()
            .from(cards, { y: 40, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out' })
            .from(cards.map((c) => c.querySelector('.pain-solution')), { opacity: 0, x: -12, duration: 0.5, stagger: 0.12 }, '-=0.35'),
      })
    },
    { scope: root, dependencies: [reducedMotion] },
  )

  return (
    <section ref={root} className="relative overflow-x-clip">
      <div className="glow-orb top-10 -left-40 size-[420px] bg-cyan" />
      <BigWord reducedMotion={reducedMotion} direction={1} className="bottom-10">
        SIMPLIFICA
      </BigWord>
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-12">
        <div className="self-start lg:sticky lg:top-32">
          <h2 className="reveal-title max-w-[14ch] text-[clamp(1.9rem,4.6vw,3.6rem)] text-silver">¿Te pasa alguna de estas cosas?</h2>
          <p className="mt-5 max-w-md text-mist">La tecnología correcta te ahorra tiempo y te trae más clientes. Así lo resuelvo:</p>
        </div>

        <ul className="grid gap-5">
          {PAINS.map((p) => (
            <li key={p.problem} className="pain-card spotlight grid gap-5 rounded-3xl border border-line bg-ink-2/80 p-6 backdrop-blur-sm sm:grid-cols-2 sm:gap-8 sm:p-8">
              <p className="flex gap-3 text-lg font-semibold text-silver">
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-magenta/15 text-magenta">
                  <X className="size-4" strokeWidth={2.5} />
                </span>
                {p.problem}
              </p>
              <p className="pain-solution flex gap-3 border-t border-line pt-5 text-mist sm:border-t-0 sm:border-l sm:pt-0 sm:pl-8">
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-cyan/15 text-cyan">
                  <Check className="size-4" strokeWidth={2.5} />
                </span>
                {p.solution}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
