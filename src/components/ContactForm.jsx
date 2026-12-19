import { useState } from 'react'
import WhatsAppIcon from './WhatsAppIcon'
import { SERVICES, whatsappLink } from '../data/content'

const field =
  'w-full rounded-2xl border border-line bg-ink px-4 py-3 text-silver placeholder:text-mist/60 transition-colors focus:border-cyan focus:outline-none'

/** Formulario sin servidor: arma el mensaje y abre WhatsApp con el texto ya escrito. */
export default function ContactForm() {
  const [error, setError] = useState('')

  const onSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = data.get('name').trim()
    const type = data.get('type')
    const message = data.get('message').trim()
    if (!name || !message) {
      setError('Escribe tu nombre y cuéntame brevemente tu idea para enviar el mensaje.')
      return
    }
    setError('')
    const text = `Hola Neutro-Lex, soy ${name}.\nMe interesa: ${type}.\n\n${message}`
    window.open(whatsappLink(text), '_blank', 'noopener')
  }

  return (
    <form onSubmit={onSubmit} noValidate className="spotlight mx-auto mt-12 grid max-w-3xl gap-4 rounded-3xl border border-line bg-ink-2 p-5 text-left sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm text-mist">
          Tu nombre
          <input name="name" autoComplete="name" className={field} placeholder="Ej. María" />
        </label>
        <label className="grid gap-2 text-sm text-mist">
          ¿Qué necesitas?
          <select name="type" className={field} defaultValue={SERVICES[0].title}>
            {SERVICES.map((s) => (
              <option key={s.id}>{s.title}</option>
            ))}
            <option>Otro / aún no lo sé</option>
          </select>
        </label>
      </div>
      <label className="grid gap-2 text-sm text-mist">
        Cuéntame tu idea
        <textarea
          name="message"
          rows={4}
          className={`${field} resize-y`}
          placeholder="Ej. Tengo una pastelería y quiero una página para recibir pedidos."
        />
      </label>
      {error && (
        <p role="alert" className="text-sm text-magenta">
          {error}
        </p>
      )}
      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-sm text-mist">Se abrirá WhatsApp con tu mensaje listo para enviar.</p>
        <button type="submit" data-magnetic className="btn btn-primary w-full sm:w-auto">
          <WhatsAppIcon className="size-5" />
          Enviar por WhatsApp
        </button>
      </div>
    </form>
  )
}
