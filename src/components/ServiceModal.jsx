import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import CurrencyToggle from './CurrencyToggle'
import Preview from './Previews'
import WhatsAppIcon from './WhatsAppIcon'
import { SERVICES, formatPrice, whatsappLink } from '../data/content'

/** Ventana de un servicio con sus 3 planes. En celular se ve un plan a la vez; en computadora, los tres juntos. */
export default function ServiceModal({ selection, currency, onCurrencyChange, onClose }) {
  const dialogRef = useRef(null)
  const service = SERVICES.find((s) => s.id === selection?.id)

  // Abrir / cerrar el <dialog> nativo (Esc y foco los maneja el navegador)
  useEffect(() => {
    const dialog = dialogRef.current
    if (service && !dialog.open) dialog.showModal()
    if (!service && dialog.open) dialog.close()
  }, [service])

  return (
    <dialog
      ref={dialogRef}
      className="service-modal"
      aria-labelledby="modal-title"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === dialogRef.current && onClose()}
    >
      {service && (
        <Plans key={service.id} service={service} initialPlan={selection.plan} currency={currency} onCurrencyChange={onCurrencyChange} onClose={onClose} />
      )}
    </dialog>
  )
}

function Plans({ service, initialPlan, currency, onCurrencyChange, onClose }) {
  const [active, setActive] = useState(initialPlan)

  return (
    <div className="h-full overflow-y-auto overscroll-contain md:max-h-[92dvh]" data-lenis-prevent>
      {/* Cabecera siempre visible, para poder cerrar en cualquier momento */}
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-ink-2 px-5 py-3 sm:px-9">
        <h2 id="modal-title" className="text-lg sm:text-2xl" style={{ color: service.color }}>
          {service.title}
        </h2>
        <button type="button" onClick={onClose} className="flex min-h-11 items-center gap-2 rounded-[10px] border border-[#454b66] px-4 font-semibold text-white hover:border-white">
          <X className="size-4" />
          Cerrar
        </button>
      </div>

      <div className="px-5 pt-6 pb-10 sm:px-9 sm:pt-8">
        <div className="flex flex-wrap items-start justify-between gap-x-10 gap-y-5">
          <p className="max-w-[62ch] text-silver">{service.whyPrice}</p>
          <CurrencyToggle currency={currency} onChange={onCurrencyChange} />
        </div>

        {/* Selector de plan, solo en celular */}
        <div role="group" aria-label="Elige un plan" className="mt-6 grid grid-cols-3 rounded-[10px] border border-[#454b66] p-1 md:hidden">
          {service.plans.map((plan, i) => (
            <button
              key={plan.name}
              type="button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              className={`min-h-11 rounded-md px-1 text-[0.95rem] font-semibold ${active === i ? 'bg-silver text-ink' : 'text-mist'}`}
            >
              {plan.name}
            </button>
          ))}
        </div>

        <ul className="mt-6 grid gap-x-8 md:mt-8 md:grid-cols-3">
          {service.plans.map((plan, i) => (
            <li key={plan.name} className={`flex-col md:flex ${active === i ? 'flex' : 'hidden'}`}>
              <div className="h-[15.5rem] overflow-hidden rounded-[10px] bg-ink p-4 pb-0 md:aspect-[5/4] md:h-auto">
                {/* La página se ve más chica para que entre completa y se note cuánto crece en cada plan */}
                <Preview serviceId={service.id} level={i + 1} className={`h-full ${service.id === 'paginas' ? 'mx-auto w-[70%]' : ''}`} />
              </div>

              <h3 className="mt-5 text-xl text-white">
                {plan.name}
                {plan.recommended && <span className="text-base font-normal text-silver"> (el que recomiendo)</span>}
              </h3>
              <p className="mt-1 text-[2rem] leading-tight font-bold text-white tabular-nums">{formatPrice(plan.price, currency)}</p>
              <p className="text-silver tabular-nums">+ {formatPrice(plan.monthly, currency)} al mes</p>
              <p className="text-mist">Listo en {plan.delivery}</p>

              <p className="mt-4 font-semibold" style={{ color: service.color }}>
                ¿Por qué {formatPrice(plan.price, currency)}?
              </p>
              <p className="mt-1 text-silver md:min-h-[6.5rem]">{plan.why}</p>

              <p className="mt-5 font-semibold text-white">{i === 0 ? 'Incluye:' : `Todo lo del plan ${service.plans[i - 1].name}, y además:`}</p>
              <ul className="mt-2 mb-7 list-disc space-y-1.5 pl-5 text-silver marker:text-[#7d849b]">
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>

              <a
                href={whatsappLink(
                  `Hola Neutro-Lex, me interesa el plan ${plan.name} de ${service.title} (${formatPrice(plan.price, currency)}). ¿Me das más información?`,
                )}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp mt-auto"
              >
                <WhatsAppIcon className="size-5" />
                Pedir el plan {plan.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10 max-w-[72ch] space-y-3 border-t border-line pt-6 text-mist">
          <p>
            <span className="font-semibold text-white">Ten en cuenta: </span>
            {service.notIncluded}
          </p>
          <p>
            ¿Ninguno calza con lo que buscas?{' '}
            <a
              href={whatsappLink(`Hola Neutro-Lex, quiero cotizar algo a mi medida de ${service.title}: `)}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-white underline decoration-[#5d6480] underline-offset-4 hover:decoration-white"
            >
              Cuéntame y te cotizo solo lo que necesitas
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  )
}
