import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Plus, Check } from 'lucide-react'
import BigWord from './BigWord'
import { BrowserMock, DashboardMock, PhoneMock } from './Mockups'
import { SERVICES, GUIDE, TERMS, formatPrice } from '../data/content'

gsap.registerPlugin(useGSAP)

const PREVIEWS = { paginas: BrowserMock, sistemas: DashboardMock, apps: PhoneMock }

export default function Services({ currency, onOpen, reducedMotion }) {
  const root = useRef(null)
  const preview = useRef(null)
  const [hovered, setHovered] = useState(null)
  const handlers = useRef(null)

  // Vista previa flotante que sigue al cursor (solo con mouse)
  useGSAP(
    (_, contextSafe) => {
      if (reducedMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
      gsap.set(preview.current, { autoAlpha: 0, scale: 0.85, rotate: -4 })
      const toX = gsap.quickTo(preview.current, 'x', { duration: 0.55, ease: 'power3' })
      const toY = gsap.quickTo(preview.current, 'y', { duration: 0.55, ease: 'power3' })
      handlers.current = {
        move: contextSafe((e) => {
          toX(e.clientX + 28)
          toY(e.clientY - 120)
        }),
        enter: contextSafe((id) => {
          setHovered(id)
          gsap.to(preview.current, { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.4, ease: 'power3.out' })
        }),
        leave: contextSafe(() => {
          gsap.to(preview.current, { autoAlpha: 0, scale: 0.85, rotate: -4, duration: 0.3 })
        }),
      }
      return () => (handlers.current = null)
    },
    { scope: root, dependencies: [reducedMotion] },
  )

  return (
    <section id="servicios" ref={root} className="relative overflow-hidden py-24 sm:py-32">
      <BigWord reducedMotion={reducedMotion} className="top-6 sm:top-0">
        SERVICIOS
      </BigWord>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 className="reveal-title text-[clamp(1.9rem,4.6vw,3.6rem)] text-silver">¿Qué quieres crear?</h2>
          <p className="text-mist lg:max-w-md lg:justify-self-end">
            Elige un servicio para ver qué incluye cada plan y cuánto cuesta. Todos los planes se pueden ajustar a lo que
            necesites.
          </p>
        </div>

        <ul className="mt-14 border-t border-line" onPointerLeave={() => handlers.current?.leave()}>
          {SERVICES.map((s) => {
            const from = Math.min(...s.plans.map((p) => p.price))
            return (
              <li key={s.id} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => onOpen(s.id)}
                  onPointerEnter={() => handlers.current?.enter(s.id)}
                  onPointerMove={(e) => handlers.current?.move(e)}
                  aria-haspopup="dialog"
                  className="group relative grid w-full items-center gap-x-8 gap-y-3 py-8 text-left sm:py-11 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto]"
                >
                  {/* Línea de neón que se enciende al pasar el mouse */}
                  <span
                    aria-hidden="true"
                    className="neon-gradient absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                  <span className="font-display text-[clamp(2rem,6vw,5.2rem)] leading-[1.02] font-bold text-silver transition-all duration-500 group-hover:translate-x-3 group-hover:text-white">
                    {s.title}
                  </span>

                  <span className="max-w-[44ch] text-mist">{s.summary}</span>

                  <span className="flex items-center justify-between gap-5 lg:justify-end">
                    <span className="lg:text-right">
                      <span className="block text-xs text-mist">desde</span>
                      <span className="font-display text-lg font-bold whitespace-nowrap text-silver sm:text-xl">{formatPrice(from, currency)}</span>
                    </span>
                    <span className="grid size-14 shrink-0 place-items-center rounded-full border border-line transition-all duration-500 group-hover:rotate-90 group-hover:border-magenta group-hover:bg-magenta group-hover:text-ink">
                      <Plus className="size-6" />
                      <span className="sr-only">Ver planes de {s.title}</span>
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Guía rápida para quien no sabe qué elegir */}
          <div>
            <h3 className="text-xl text-silver">¿No sabes cuál necesitas?</h3>
            <ul className="mt-5 grid gap-3">
              {GUIDE.map((g) => (
                <li key={g.serviceId}>
                  <button
                    type="button"
                    onClick={() => onOpen(g.serviceId)}
                    aria-haspopup="dialog"
                    className="spotlight w-full rounded-2xl border border-line bg-ink-2 px-5 py-4 text-left text-[0.95rem] text-mist transition-colors hover:text-silver"
                  >
                    {g.need}
                    <span className="mt-1 block font-semibold text-cyan">{SERVICES.find((s) => s.id === g.serviceId).title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Condiciones claras */}
          <ul className="grid content-start gap-px self-start overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
            {TERMS.map((t) => (
              <li key={t.title} className="spotlight bg-ink p-6 sm:p-7">
                <Check className="size-5 text-magenta" />
                <p className="mt-3 font-semibold text-silver">{t.title}</p>
                <p className="mt-1.5 text-[0.95rem] text-mist">{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Tarjeta flotante con el ejemplo del servicio */}
      <div ref={preview} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-30 hidden w-[340px] lg:block" style={{ visibility: 'hidden' }}>
        {Object.entries(PREVIEWS).map(([id, Mock]) => (
          <div key={id} className={`transition-opacity duration-300 ${hovered === id ? 'opacity-100' : 'absolute inset-x-0 top-0 opacity-0'}`}>
            <Mock />
          </div>
        ))}
      </div>
    </section>
  )
}
