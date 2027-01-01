import { useEffect, useRef, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Services from './components/Services'
import ServiceModal from './components/ServiceModal'
import WhyPrice from './components/WhyPrice'
import Process from './components/Process'
import About from './components/About'
import Faq from './components/Faq'
import Contact from './components/Contact'
import WhatsAppIcon from './components/WhatsAppIcon'
import { useLenis, usePrefersReducedMotion } from './hooks/useLenis'
import { whatsappLink } from './data/content'

function useIsMobile() {
  const [mobile, setMobile] = useState(() => window.matchMedia('(max-width: 767px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const onChange = () => setMobile(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return mobile
}

/** ¿Se está viendo la sección con ese id? */
function useSectionVisible(id) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '0px 0px -25% 0px' })
    io.observe(document.getElementById(id))
    return () => io.disconnect()
  }, [id])
  return visible
}

export default function App() {
  const reducedMotion = usePrefersReducedMotion()
  const isMobile = useIsMobile()
  const lenis = useLenis(!reducedMotion)
  const [selection, setSelection] = useState(null) // { id: servicio, plan: 0 | 1 | 2 }
  const scrollBefore = useRef(null) // dónde estaba el visitante antes de abrir la ventana
  const contactVisible = useSectionVisible('contacto')
  const [currency, setCurrency] = useState(() => localStorage.getItem('currency') || 'PEN')

  useEffect(() => localStorage.setItem('currency', currency), [currency])

  // Enlaces directos a una sección (por ejemplo neutrolex.github.io/#apps, para mandarlo por WhatsApp)
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (target) document.fonts.ready.then(() => target.scrollIntoView({ behavior: 'instant' }))
  }, [])

  // Detener el scroll de fondo mientras la ventana de planes está abierta
  useEffect(() => {
    if (!lenis) return
    if (selection) lenis.stop()
    else lenis.start()
  }, [selection, lenis])

  // El botón "atrás" del celular cierra la ventana en vez de salir de la página (la URL no cambia)
  const openPlans = (id, plan = 1) => {
    scrollBefore.current = window.scrollY
    window.history.pushState({ planes: id }, '')
    setSelection({ id, plan })
  }
  const closePlans = () => {
    if (window.history.state?.planes) window.history.back()
    else setSelection(null)
  }
  useEffect(() => {
    const onPop = () => {
      setSelection(null)
      if (scrollBefore.current === null) return
      // Al volver atrás el navegador salta a la sección de la dirección (#servicios): se regresa a donde estaba
      const top = scrollBefore.current
      scrollBefore.current = null
      requestAnimationFrame(() => window.scrollTo({ top, behavior: 'instant' }))
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  return (
    <>
      <a
        href="#servicios"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[10px] focus:bg-silver focus:px-4 focus:py-2 focus:text-ink"
      >
        Saltar a los servicios
      </a>
      <Nav />
      <main>
        <Hero currency={currency} reducedMotion={reducedMotion} isMobile={isMobile} />
        <Services currency={currency} onCurrencyChange={setCurrency} onOpen={openPlans} reducedMotion={reducedMotion} />
        <WhyPrice currency={currency} reducedMotion={reducedMotion} />
        <Process />
        <About />
        <Faq />
        <Contact />
      </main>

      <ServiceModal selection={selection} currency={currency} onCurrencyChange={setCurrency} onClose={closePlans} />

      {/* Botón flotante de WhatsApp: en celular y tablet (en computadora ya está en el menú); se oculta sobre el formulario */}
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="Escríbeme por WhatsApp"
        className={`fixed right-4 bottom-4 z-30 size-14 place-items-center rounded-full bg-whatsapp text-white lg:hidden ${contactVisible ? 'hidden' : 'grid'}`}
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </>
  )
}
