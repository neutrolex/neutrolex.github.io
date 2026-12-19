import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Emblem from './Emblem'
import SafeScene, { hasWebGL } from './SafeScene'
import NetworkCanvas from './NetworkCanvas'
import WhatsAppIcon from './WhatsAppIcon'
import { Check } from 'lucide-react'
import { BRAND, HERO_PERKS, whatsappLink } from '../data/content'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// El 3D se carga aparte para que el texto aparezca de inmediato
const NetworkScene = lazy(() => import('./NetworkScene'))
const CAN_3D = hasWebGL()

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

  const pinned = !reducedMotion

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

      // Al bajar (el inicio queda fijo): el texto se va, la red forma el emblema y aparece la frase final
      if (!pinned) return
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            onUpdate: (self) => (progress.current = self.progress),
          },
        })
        .to('.hero-content', { yPercent: -14, opacity: 0, duration: 0.3 }, 0)
        .fromTo('.hero-caption', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.2 }, 0.72)
        .to('.hero-hint', { opacity: 0, duration: 0.1 }, 0)
    },
    { scope: root, dependencies: [reducedMotion, pinned] },
  )

  const words = BRAND.name.split(' ')
  const sceneProps = { progress, active, reducedMotion, isMobile }

  return (
    <section ref={root} id="inicio" className={`relative ${pinned ? 'h-[230svh]' : 'h-[100svh]'}`}>
      <div className="sticky top-0 h-[100svh] min-h-[600px] overflow-hidden">
      <div className="absolute inset-0">
        {/* 3D con WebGL; si el navegador no puede, la misma red en Canvas 2D */}
        {CAN_3D ? (
          <SafeScene fallback={<NetworkCanvas {...sceneProps} />}>
            <Suspense fallback={null}>
              <NetworkScene {...sceneProps} />
            </Suspense>
          </SafeScene>
        ) : (
          <NetworkCanvas {...sceneProps} />
        )}
      </div>
      {/* Viñeta para que el texto se lea sobre el 3D */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--color-ink)_85%)]" />

      <div className="hero-content pointer-events-none relative z-10 flex h-full flex-col items-center justify-center px-5 pt-16 text-center">
        <Emblem className="hero-emblem w-[clamp(120px,24vw,230px)] drop-shadow-[0_0_40px_rgba(123,92,255,0.35)]" />

        <h1 aria-label={BRAND.name} className="mt-6 whitespace-nowrap text-[clamp(1.6rem,8.4vw,7.2rem)] font-bold tracking-[0.01em]">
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
          <a href="#servicios" data-magnetic className="btn btn-primary">
            Ver servicios y precios
          </a>
          <a
            href={whatsappLink('Hola Neutro-Lex, vi tu página y quiero información sobre un proyecto.')}
            target="_blank"
            rel="noreferrer"
            data-magnetic
            className="btn btn-ghost"
          >
            <WhatsAppIcon className="size-5 text-[#25d366]" />
            Escribir por WhatsApp
          </a>
        </div>

        <ul className="hero-cta mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-mist">
          {HERO_PERKS.map((perk) => (
            <li key={perk} className="flex items-center gap-1.5">
              <Check className="size-4 text-cyan" strokeWidth={2.5} />
              {perk}
            </li>
          ))}
        </ul>
      </div>

      {/* Frase que aparece cuando la red termina de formar el emblema */}
      <p className="hero-caption pointer-events-none absolute inset-x-0 bottom-[12svh] z-10 px-5 text-center font-display text-[clamp(1.3rem,3.4vw,2.6rem)] font-bold text-silver opacity-0">
        Conecto tu negocio con tus clientes.
      </p>

      {/* Indicador para hacer scroll */}
      {pinned && (
        <div className="hero-hint pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-mist sm:flex">
          Desliza
          <span className="h-10 w-px animate-pulse bg-gradient-to-b from-cyan to-transparent" />
        </div>
      )}
      </div>
    </section>
  )
}
