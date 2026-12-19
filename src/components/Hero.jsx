import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Emblem from './Emblem'
import WhatsAppIcon from './WhatsAppIcon'
import { BRAND, whatsappLink } from '../data/content'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// El 3D se carga aparte para que el texto aparezca de inmediato
const NetworkScene = lazy(() => import('./NetworkScene'))

export default function Hero({ reducedMotion, isMobile }) {
  const root = useRef(null)
  const progress = useRef(0)
  const [active, setActive] = useState(true)

  // Pausar el 3D cuando el inicio ya no se ve (ahorra batería)
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting))
    io.observe(root.current)
    return () => io.disconnect()
  }, [])

  useGSAP(
    () => {
      if (reducedMotion) return

      // Un solo momento de entrada: emblema → nombre letra por letra → frase → botones
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from('.hero-emblem', { scale: 0.55, opacity: 0, filter: 'blur(14px)', duration: 1.3 })
        .from('.hero-char', { yPercent: 115, opacity: 0, duration: 0.9, stagger: 0.045 }, '-=0.75')
        .from('.hero-sub', { y: 18, opacity: 0, duration: 0.7 }, '-=0.45')
        .from('.hero-cta > *', { y: 14, opacity: 0, duration: 0.6, stagger: 0.08 }, '-=0.4')

      // Al bajar: el contenido sube y se desvanece, la red 3D se abre
      gsap.to('.hero-content', {
        yPercent: -18,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => (progress.current = self.progress),
        },
      })
    },
    { scope: root, dependencies: [reducedMotion] },
  )

  const words = BRAND.name.split(' ')

  return (
    <section ref={root} id="inicio" className="relative h-[100svh] min-h-[600px] overflow-hidden">
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          <NetworkScene progress={progress} active={active} reducedMotion={reducedMotion} isMobile={isMobile} />
        </Suspense>
      </div>
      {/* Viñeta para que el texto se lea sobre el 3D */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--color-ink)_85%)]" />

      <div className="hero-content pointer-events-none relative z-10 flex h-full flex-col items-center justify-center px-5 pt-16 text-center">
        <Emblem className="hero-emblem w-[clamp(120px,24vw,230px)] drop-shadow-[0_0_40px_rgba(123,92,255,0.35)]" />

        <h1 aria-label={BRAND.name} className="mt-6 whitespace-nowrap text-[clamp(1.5rem,7.3vw,7rem)] tracking-[0.04em]">
          {words.map((word, wi) => (
            <span key={wi} aria-hidden="true" className="inline-block overflow-hidden whitespace-nowrap pb-[0.08em] align-bottom">
              {[...word].map((ch, ci) => (
                <span key={ci} className="hero-char chrome-text inline-block">
                  {ch}
                </span>
              ))}
              {wi < words.length - 1 && <span className="inline-block w-[0.4em]" />}
            </span>
          ))}
        </h1>

        <p className="hero-sub mt-5 max-w-[34ch] text-[clamp(1.05rem,2.2vw,1.35rem)] text-mist">{BRAND.tagline}</p>

        <div className="hero-cta pointer-events-auto mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <a href="#servicios" className="btn btn-primary">
            Ver servicios y precios
          </a>
          <a
            href={whatsappLink('Hola Neutro-Lex, vi tu página y quiero información sobre un proyecto.')}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
          >
            <WhatsAppIcon className="size-5 text-[#25d366]" />
            Escribir por WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
