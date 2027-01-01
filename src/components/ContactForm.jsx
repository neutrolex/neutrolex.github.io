import { useState } from 'react'
import WhatsAppIcon from './WhatsAppIcon'
import { SERVICES, whatsappLink } from '../data/content'

/** Formulario sin servidor: arma el mensaje y abre WhatsApp con el texto ya escrito. */
export default function ContactForm() {
  const [error, setError] = useState('')

  const onSubmit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = data.get('name').trim()
    const message = data.get('message').trim()
    if (!name || !message) {
      setError(!name ? 'Falta tu nombre.' : 'Cuéntame en una línea qué necesitas.')
      form.elements[!name ? 'name' : 'message'].focus()
      return
    }
    setError('')
    window.open(whatsappLink(`Hola Neutro-Lex, soy ${name}.\nMe interesa: ${data.get('type')}.\n\n${message}`), '_blank', 'noopener')
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-1.5 font-semibold text-silver">
          Tu nombre
          <input name="name" autoComplete="name" className="field font-normal" />
        </label>
        <label className="grid gap-1.5 font-semibold text-silver">
          ¿Qué necesitas?
          <select name="type" className="field font-normal" defaultValue={SERVICES[0].title}>
            {SERVICES.map((s) => (
              <option key={s.id}>{s.title}</option>
            ))}
            <option>Todavía no lo sé</option>
          </select>
        </label>
      </div>
      <label className="grid gap-1.5 font-semibold text-silver">
        Cuéntame de tu negocio
        <textarea name="message" rows={4} className="field resize-y font-normal" placeholder="Ej. Tengo una pastelería y quiero recibir pedidos por internet." />
      </label>
      {error && (
        <p role="alert" className="font-semibold text-[#ff8cc8]">
          {error}
        </p>
      )}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
        <button type="submit" className="btn btn-whatsapp shrink-0 whitespace-nowrap">
          <WhatsAppIcon className="size-5" />
          Enviar por WhatsApp
        </button>
        <p className="text-[0.95rem] text-mist">Se abre WhatsApp con tu mensaje escrito. Esta página no guarda tus datos.</p>
      </div>
    </form>
  )
}
