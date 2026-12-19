import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { BrowserMock, DashboardMock, PhoneMock } from './Mockups'
import { SHOWCASE } from '../data/content'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const MOCKS = { paginas: BrowserMock, sistemas: DashboardMock, apps: PhoneMock }

export default function Showcase({ reducedMotion }) {
  const root = useRef(null)
  const track = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion) return

      // Las barras crecen y el total de ventas cuenta hacia arriba
      const st = { trigger: root.current, start: 'top 40%', once: true }
      gsap.from('.dash-bar', { scaleY: 0, duration: 1.1, stagger: 0.07, ease: 'power3.out', scrollTrigger: st })
      const counter = { value: 0 }
      gsap.to(counter, {
        value: 8450,
        duration: 1.8,
        ease: 'power2.out',
        scrollTrigger: st,
        onUpdate: () => {
          const el = root.current?.querySelector('.sales-counter')
          if (el) el.textContent = Math.round(counter.value).toLocaleString('en-US')
        },
      })

      // La notificación del celular aparece y se va, una y otra vez
      gsap
        .timeline({ repeat: -1, repeatDelay: 2.2, delay: 1 })
        .fromTo('.phone-toast', { y: -16, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' })
        .to('.phone-toast', { y: -10, opacity: 0, duration: 0.4, delay: 2.6 })

      // En computadora: la sección queda fija y los paneles se deslizan de lado
      const mm = gsap.matchMedia()
      mm.add('(min-width: 768px)', () => {
        const distance = () => track.current.scrollWidth - window.innerWidth
        const slide = gsap.to(track.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        })
        gsap.fromTo('.showcase-progress', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${distance()}`, scrub: true } })
        // Las palabras gigantes se mueven más lento que su panel
        gsap.utils.toArray('.showcase-word').forEach((word) => {
          gsap.fromTo(word, { xPercent: 12 }, { xPercent: -12, ease: 'none', scrollTrigger: { trigger: word.parentElement, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true } })
        })
      })
      return () => mm.revert()
    },
    { scope: root, dependencies: [reducedMotion] },
  )

  return (
    <section ref={root} className="relative overflow-hidden md:h-[100svh]">
      <div className="glow-orb top-1/4 -right-32 size-[460px] bg-violet" />
      <div className="relative flex h-full flex-col justify-center gap-10 py-24 md:py-0">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <h2 className="reveal-title max-w-[18ch] text-[clamp(1.8rem,4.4vw,3.4rem)] text-silver">Así podría verse tu negocio</h2>
        </div>

        <div ref={track} className="flex flex-col gap-6 px-5 sm:px-8 md:w-max md:flex-row md:gap-8 lg:px-12">
          {SHOWCASE.map((panel) => {
            const Mock = MOCKS[panel.id]
            return (
              <article
                key={panel.id}
                className="spotlight relative grid items-center gap-8 overflow-hidden rounded-[2rem] border border-line bg-ink-2/70 p-6 backdrop-blur-sm sm:p-10 md:h-[min(64svh,580px)] md:shrink-0 md:w-[min(80vw,1120px)] md:grid-cols-[0.85fr_1.15fr]"
              >
                <span
                  aria-hidden="true"
                  className="showcase-word outline-text pointer-events-none absolute -bottom-[0.18em] left-0 font-display text-[clamp(5rem,15vw,15rem)] leading-none font-extrabold whitespace-nowrap"
                >
                  {panel.word}
                </span>
                <div className="relative">
                  <p className="text-sm font-semibold text-cyan">{panel.label}</p>
                  <h3 className="mt-3 text-[clamp(1.4rem,2.8vw,2.4rem)] text-white">{panel.title}</h3>
                  <p className="mt-4 max-w-[38ch] text-mist">{panel.text}</p>
                </div>
                <div className="relative">
                  <div className="float-slow mx-auto max-w-[460px]">
                    <Mock />
                  </div>
                </div>
              </article>
            )
          })}
          {/* Espacio final para que el último panel quede centrado */}
          <div aria-hidden="true" className="hidden w-[8vw] shrink-0 md:block" />
        </div>

        <div className="mx-auto hidden w-full max-w-7xl items-center gap-4 px-5 sm:px-8 md:flex lg:px-12">
          <div className="h-px flex-1 overflow-hidden bg-line">
            <div className="showcase-progress neon-gradient h-full origin-left" />
          </div>
          <p className="text-xs text-mist/70">Diseños de ejemplo con un negocio ficticio.</p>
        </div>
        <p className="px-5 text-xs text-mist/70 md:hidden">Diseños de ejemplo con un negocio ficticio.</p>
      </div>
    </section>
  )
}
