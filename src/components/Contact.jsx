import ContactForm from './ContactForm'
import { BRAND, CONTACT, whatsappLink, mailLink } from '../data/content'

const YEAR = new Date().getFullYear()
const link = 'inline-block py-1.5 text-lg font-semibold break-all text-white underline decoration-[#5d6480] underline-offset-4 hover:decoration-white'

export default function Contact() {
  return (
    <>
      <section id="contacto" className="bg-ink-2">
        <div className="wrap grid gap-x-16 gap-y-12 py-20 sm:py-28 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="section-title">Cuéntame qué necesitas</h2>
            <p className="mt-4 max-w-[44ch] text-lg text-mist">Te respondo con una propuesta y un precio. Preguntar no cuesta nada.</p>
            <dl className="mt-8 space-y-5">
              <div>
                <dt className="text-mist">WhatsApp</dt>
                <dd>
                  <a className={link} href={whatsappLink()} target="_blank" rel="noreferrer">
                    {CONTACT.whatsappDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-mist">Correo</dt>
                <dd>
                  <a className={link} href={mailLink('Quiero información sobre un proyecto', 'Hola Neutro-Lex, ')}>
                    {CONTACT.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-8 text-[0.95rem] text-mist">
        <p className="font-display text-sm font-semibold text-silver">{BRAND.name}</p>
        <p>© {YEAR}. Hecho en Perú.</p>
      </footer>
    </>
  )
}
