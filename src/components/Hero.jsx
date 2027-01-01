import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Emblem from './Emblem'
import SafeScene, { hasWebGL } from './SafeScene'
import NetworkCanvas from './NetworkCanvas'
import WhatsAppIcon from './WhatsAppIcon'
import { BRAND, HERO_CAPTION, SERVICES, formatPrice, whatsappLink } from '../data/content'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// El 3D se carga aparte para que el texto aparezca de inmediato
const NeonFlight = lazy(() => import('./NeonFlight'))
const CAN_3D = hasWebGL()
const MIN_PRICE = Math.min(...SERVICES.flatMap((s) => s.plans.map((p) => p.price)))

export default function Hero({ currency, reducedMotion, isMobile }) {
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
    <section ref={root} id="inicio" className={`relative ${pinned ? 'h-[210svh]' : 'h-[100svh]'}`}>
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

      <div className={`hero-content pointer-events-none relative z-10 flex h-full flex-col items-center justify-center px-5 text-center ${use3D ? 'pt-[28svh]' : 'pt-16'}`}>
        {/* Con 3D el emblema está en la escena; sin 3D se muestra la imagen del logo */}
        {!use3D && <Emblem className="hero-emblem mb-6 w-[clamp(120px,24vw,230px)]" />}

        <h1 aria-label={BRAND.name} className="whitespace-nowrap text-[clamp(1.6rem,8.4vw,7.2rem)] font-bold tracking-[0.01em]">
          {words.flatMap((word, wi) => [
            // Espacio entre palabras (fuera de cada palabra, para que se abran por separado)
            wi > 0 && <span key={`gap-${wi}`} className="inline-block w-[0.4em]" />,
            <span key={wi} aria-hidden="true" className={`hero-word-${wi} inline-block overflow-hidden whitespace-nowrap pb-[0.08em] align-bottom`}>
              {[...word].map((ch, ci) => (
                <span key={ci} className="hero-char inline-block text-white">
                  {ch}
                </span>
              ))}
            </span>,
          ])}
        </h1>

        <p className="hero-sub mt-5 max-w-[32ch] text-[clamp(1.15rem,2.4vw,1.5rem)] leading-snug text-silver">
          {BRAND.tagline} Desde {formatPrice(MIN_PRICE, currency)}.
        </p>

        <div className="hero-cta pointer-events-auto mt-8 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row">
          <a href="#servicios" className="btn btn-light">
            Ver servicios y precios
          </a>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn-line text-white">
            <WhatsAppIcon className="size-5 text-whatsapp" />
            Escribir por WhatsApp
          </a>
        </div>
      </div>

      {/* Pregunta que aparece al llegar al espacio oscuro y da paso a los servicios */}
      <p className="hero-caption pointer-events-none absolute inset-x-0 bottom-[12svh] z-10 px-5 text-center font-display text-[clamp(1.3rem,3.4vw,2.6rem)] font-semibold text-white opacity-0">
        {HERO_CAPTION}
      </p>
      </div>
    </section>
  )
}
