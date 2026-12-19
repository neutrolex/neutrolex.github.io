import { Mail } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import ContactForm from './ContactForm'
import BigWord from './BigWord'
import { BRAND, CONTACT, whatsappLink, mailLink } from '../data/content'

const YEAR = new Date().getFullYear()

export default function Contact({ reducedMotion }) {
  return (
    <>
      <section id="contacto" className="relative overflow-hidden">
        <BigWord reducedMotion={reducedMotion} className="top-16">
          HABLEMOS
        </BigWord>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-[radial-gradient(ellipse_at_bottom,rgba(123,92,255,0.22),transparent_65%)]"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-28 text-center sm:py-36">
          <h2 className="reveal-title mx-auto max-w-[18ch] text-[clamp(1.9rem,5.4vw,4rem)] text-silver">¿Tienes una idea? Hagámosla realidad.</h2>
          <p className="mx-auto mt-5 max-w-[46ch] text-mist">
            Cuéntame qué necesitas y te respondo con una propuesta y un precio, sin compromiso.
          </p>

          <ContactForm />

          <p className="mt-10 text-sm text-mist">O escríbeme directamente:</p>
          <div className="mx-auto mt-4 grid max-w-3xl gap-4 sm:grid-cols-2">
            <a
              href={whatsappLink('Hola Neutro-Lex, vi tu página y quiero información sobre un proyecto.')}
              target="_blank"
              rel="noreferrer"
              className="spotlight group flex items-center gap-4 rounded-3xl border border-line bg-ink-2 p-6 text-left transition-colors hover:border-[#25d366]/70"
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[#25d366]/12 text-[#25d366]">
                <WhatsAppIcon className="size-7" />
              </span>
              <span>
                <span className="block font-semibold text-silver">Escríbeme por WhatsApp</span>
                <span className="text-mist">{CONTACT.whatsappDisplay}</span>
              </span>
            </a>
            <a
              href={mailLink('Quiero información sobre un proyecto', 'Hola Neutro-Lex, ')}
              className="spotlight group flex items-center gap-4 rounded-3xl border border-line bg-ink-2 p-6 text-left transition-colors hover:border-magenta/70"
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-magenta/12 text-magenta">
                <Mail className="size-7" strokeWidth={1.6} />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-silver">Envíame un correo</span>
                <span className="block truncate text-mist">{CONTACT.email}</span>
              </span>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-8 text-sm text-mist sm:flex-row">
          <p className="font-display text-xs font-bold tracking-[0.06em] text-silver">{BRAND.name}</p>
          <p>© {YEAR} Hecho en Perú</p>
        </div>
      </footer>
    </>
  )
}
