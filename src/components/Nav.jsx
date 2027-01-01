import { useEffect, useState } from 'react'
import Emblem from './Emblem'
import WhatsAppIcon from './WhatsAppIcon'
import { whatsappLink } from '../data/content'

const LINKS = [
  { id: 'servicios', label: 'Servicios y precios' },
  { id: 'por-que', label: 'Por qué ese precio' },
  { id: 'proceso', label: 'Cómo trabajamos' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'preguntas', label: 'Preguntas' },
  { id: 'contacto', label: 'Contacto' },
]

/** Sección que se está viendo, para marcarla en el menú. */
function useCurrentSection() {
  const [current, setCurrent] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => setCurrent((prev) => (e.isIntersecting ? e.target.id : prev === e.target.id ? '' : prev))),
      { rootMargin: '-35% 0px -64% 0px' },
    )
    LINKS.map((l) => document.getElementById(l.id)).filter(Boolean).forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return current
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const current = useCurrentSection()

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-ink">
      <nav aria-label="Principal" className="wrap flex h-16 items-center justify-between gap-6">
        <a href="#inicio" className="flex items-center gap-2.5" aria-label="NEUTRO - LEX, ir al inicio" onClick={() => setOpen(false)}>
          <Emblem className="size-9" />
          <span className="font-display text-sm font-semibold whitespace-nowrap text-white">NEUTRO - LEX</span>
        </a>

        <ul className="hidden items-center gap-6 text-[0.95rem] lg:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={current === l.id ? 'true' : undefined}
                className={`border-b-2 py-1 transition-colors ${current === l.id ? 'border-white text-white' : 'border-transparent text-mist hover:text-white'}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn-whatsapp hidden min-h-10 py-1.5 text-[0.95rem] lg:inline-flex">
          <WhatsAppIcon className="size-4" />
          Escríbeme
        </a>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu-movil"
          onClick={() => setOpen((v) => !v)}
          className="min-h-11 rounded-[10px] border border-[#454b66] px-4 font-semibold text-white lg:hidden"
        >
          {open ? 'Cerrar' : 'Menú'}
        </button>
      </nav>

      <ul id="menu-movil" hidden={!open} className="wrap max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line pb-3 lg:hidden">
        {LINKS.map((l) => (
          <li key={l.id} className="border-b border-line last:border-0">
            <a
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              aria-current={current === l.id ? 'true' : undefined}
              className={`block py-3.5 text-lg ${current === l.id ? 'font-semibold text-white' : 'text-silver'}`}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  )
}
