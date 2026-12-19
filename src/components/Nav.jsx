import Emblem from './Emblem'
import CurrencyToggle from './CurrencyToggle'
import WhatsAppIcon from './WhatsAppIcon'
import { whatsappLink } from '../data/content'

const LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#proceso', label: 'Cómo trabajo' },
  { href: '#preguntas', label: 'Preguntas' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Nav({ currency, onCurrencyChange }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <nav
        aria-label="Principal"
        className="mx-auto mt-3 flex max-w-7xl items-center justify-between gap-3 rounded-full border border-line/70 bg-ink/70 py-2 pr-2 pl-3 backdrop-blur-md sm:mt-4 sm:mx-4 lg:mx-auto"
      >
        <a href="#inicio" className="flex items-center gap-2.5" aria-label="NEUTRO - LEX, ir al inicio">
          <Emblem className="size-9" />
          <span className="hidden font-display text-sm font-bold tracking-[0.04em] text-silver sm:inline">NEUTRO - LEX</span>
        </a>

        <ul className="hidden items-center gap-7 text-[0.95rem] text-mist md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-silver">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <CurrencyToggle currency={currency} onChange={onCurrencyChange} />
          <a
            href={whatsappLink('Hola Neutro-Lex, vi tu página y quiero información sobre un proyecto.')}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary px-4 py-2 text-sm"
            aria-label="Escríbeme por WhatsApp"
          >
            <WhatsAppIcon className="size-4" />
            <span className="hidden sm:inline">Escríbeme</span>
          </a>
        </div>
      </nav>
    </header>
  )
}
