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
const NeonFlight = lazy(() => import('./NeonFlight'))
const CAN_3D = hasWebGL()

export default function Hero({ reducedMotion, isMobile }) {
  const root = useRef(null)
  const progress = useRef(0)
  const [active, setActive] = useState(true)
  // Si el 3D falla al cargar, se pasa a la red en Canvas 2D con el emblema en imagen
  const [use3D, setUse3D] = useState(CAN_3D)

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

      // Un solo momento de entrada: nombre letra por letra → frase → botones
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.25 })
      if (root.current.querySelector('.hero-emblem'))
        intro.from('.hero-emblem', { scale: 0.55, opacity: 0, filter: 'blur(14px)', duration: 1.3 })
      intro
        .from('.hero-char', { yPercent: 115, opacity: 0, duration: 0.9, stagger: 0.045 }, '-=0.75')
        .from('.hero-sub', { y: 18, opacity: 0, duration: 0.7 }, '-=0.45')
        .from('.hero-cta > *', { y: 14, opacity: 0, duration: 0.6, stagger: 0.08 }, '-=0.4')

      // Al bajar (el inicio queda fijo): el nombre se abre hacia los costados mientras la cámara
      // vuela hacia el emblema, lo atraviesa y llega al espacio oscuro, donde aparece la frase final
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
        .to('.hero-hint', { opacity: 0, duration: 0.06 }, 0)
        .to('.hero-sub, .hero-cta, .hero-emblem', { opacity: 0, y: -30, duration: 0.14, stagger: 0.02 }, 0)
        .to('.hero-word-0', { xPercent: -150, opacity: 0, duration: 0.32, ease: 'power1.in' }, 0.03)
        .to('.hero-word-2', { xPercent: 150, opacity: 0, duration: 0.32, ease: 'power1.in' }, 0.03)
        .to('.hero-word-1', { scale: 0, opacity: 0, duration: 0.16 }, 0.03)
        .fromTo('.hero-caption', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.14 }, 0.66)
        .set({}, {}, 1) // la línea de tiempo dura 1, igual que el avance del scroll
    },
    { scope: root, dependencies: [reducedMotion, pinned, use3D], revertOnUpdate: true },
  )

  const words = BRAND.name.split(' ')
  const sceneProps = { progress, active, reducedMotion, isMobile }

  return (
    <section ref={root} id="inicio" className={`relative ${pinned ? 'h-[320svh]' : 'h-[100svh]'}`}>
      <div className="sticky top-0 h-[100svh] min-h-[600px] overflow-hidden">
      <div className="absolute inset-0">
        {/* Vuelo 3D con WebGL; si el navegador no puede, la red en Canvas 2D */}
        {use3D ? (
          <SafeScene onError={() => setUse3D(false)}>
            <Suspense fallback={null}>
              <NeonFlight {...sceneProps} />
            </Suspense>
          </SafeScene>
        ) : (
          <NetworkCanvas {...sceneProps} />
        )}
      </div>
      {/* Viñeta para que el texto se lea sobre el 3D */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--color-ink)_85%)]" />

      <div className={`hero-content pointer-events-none relative z-10 flex h-full flex-col items-center justify-center px-5 text-center ${use3D ? 'pt-[24svh] sm:pt-[28svh]' : 'pt-16'}`}>
        {/* Con 3D el emblema está en la escena; sin 3D se muestra la imagen del logo */}
        {!use3D && <Emblem className="hero-emblem mb-6 w-[clamp(120px,24vw,230px)] drop-shadow-[0_0_40px_rgba(123,92,255,0.35)]" />}

        <h1 aria-label={BRAND.name} className="whitespace-nowrap text-[clamp(1.6rem,8.4vw,7.2rem)] font-bold tracking-[0.01em]">
          {words.flatMap((word, wi) => [
            // Espacio entre palabras (fuera de cada palabra, para que se abran por separado)
            wi > 0 && <span key={`gap-${wi}`} className="inline-block w-[0.4em]" />,
            <span key={wi} aria-hidden="true" className={`hero-word-${wi} inline-block overflow-hidden whitespace-nowrap pb-[0.08em] align-bottom`}>
              {[...word].map((ch, ci) => (
                <span key={ci} className="hero-char chrome-text inline-block">
                  {ch}
                </span>
              ))}
            </span>,
          ])}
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

      {/* Frase que aparece al llegar al espacio oscuro */}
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
