import { useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Pains from './components/Pains'
import Showcase from './components/Showcase'
import Services from './components/Services'
import ServiceModal from './components/ServiceModal'
import Process from './components/Process'
import About from './components/About'
import Faq from './components/Faq'
import Contact from './components/Contact'
import WhatsAppIcon from './components/WhatsAppIcon'
import Ambient from './components/Ambient'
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

export default function App() {
  const reducedMotion = usePrefersReducedMotion()
  const isMobile = useIsMobile()
  const lenis = useLenis(!reducedMotion)
  const [openService, setOpenService] = useState(null)
  const [currency, setCurrency] = useState(() => localStorage.getItem('currency') || 'PEN')

  useEffect(() => localStorage.setItem('currency', currency), [currency])

  // Detener el scroll de fondo mientras la ventana de un servicio está abierta
  useEffect(() => {
    if (!lenis) return
    if (openService) lenis.stop()
    else lenis.start()
  }, [openService, lenis])

  return (
    <>
      <a href="#servicios" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink-2 focus:px-4 focus:py-2">
        Saltar a los servicios
      </a>
      <Nav currency={currency} onCurrencyChange={setCurrency} />
      <main>
        <Hero reducedMotion={reducedMotion} isMobile={isMobile} />
        <Marquee />
        <Pains reducedMotion={reducedMotion} />
        <Showcase reducedMotion={reducedMotion} />
        <Services currency={currency} onOpen={setOpenService} reducedMotion={reducedMotion} />
        <Process reducedMotion={reducedMotion} />
        <About />
        <Faq />
        <Contact reducedMotion={reducedMotion} />
      </main>

      <ServiceModal
        serviceId={openService}
        currency={currency}
        onCurrencyChange={setCurrency}
        onClose={() => setOpenService(null)}
        reducedMotion={reducedMotion}
      />

      {/* Botón flotante de WhatsApp */}
      <a
        href={whatsappLink('Hola Neutro-Lex, vi tu página y quiero información sobre un proyecto.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Escríbeme por WhatsApp"
        className="fixed right-4 bottom-4 z-30 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.4)] transition-transform hover:scale-105 sm:right-6 sm:bottom-6"
      >
        <WhatsAppIcon className="size-7" />
      </a>

      {/* Luz del cursor, grano, botones magnéticos y títulos animados (va al final a propósito) */}
      <Ambient reducedMotion={reducedMotion} />
    </>
  )
}
