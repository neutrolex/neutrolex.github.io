import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Check, X, Clock } from 'lucide-react'
import CurrencyToggle from './CurrencyToggle'
import WhatsAppIcon from './WhatsAppIcon'
import { SERVICES, formatPrice, whatsappLink, mailLink } from '../data/content'

gsap.registerPlugin(useGSAP)

export default function ServiceModal({ serviceId, currency, onCurrencyChange, onClose, reducedMotion }) {
  const dialogRef = useRef(null)
  const service = SERVICES.find((s) => s.id === serviceId)

  // Abrir / cerrar el <dialog> nativo (Esc y foco los maneja el navegador)
  useEffect(() => {
    const dialog = dialogRef.current
    if (service && !dialog.open) dialog.showModal()
    if (!service && dialog.open) dialog.close()
  }, [service])

  useGSAP(
    () => {
      if (!service || reducedMotion) return
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from(dialogRef.current, { opacity: 0, y: 30, scale: 0.97, duration: 0.45 })
        .from('.plan-card', { opacity: 0, y: 24, duration: 0.5, stagger: 0.08 }, '-=0.2')
    },
    { scope: dialogRef, dependencies: [serviceId], revertOnUpdate: true },
  )

  // Cerrar al hacer clic fuera de la ventana
  const onBackdropClick = (e) => {
    if (e.target === dialogRef.current) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className="service-modal"
      aria-labelledby="modal-title"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={onBackdropClick}
    >
      {service && (
        <div className="max-h-[inherit] overflow-y-auto overscroll-contain" data-lenis-prevent>
          <div className="relative p-6 sm:p-10">
            <div className="neon-gradient absolute inset-x-0 top-0 h-px opacity-70" aria-hidden="true" />

            <div className="flex items-start justify-between gap-4">
              <div className="max-w-2xl">
                <h2 id="modal-title" className="text-[clamp(1.5rem,4vw,2.4rem)] text-silver">
                  {service.title}
                </h2>
                <p className="mt-3 text-mist">{service.description}</p>
                <p className="mt-3 text-sm text-mist">
                  <span className="text-silver">Ideal para:</span> {service.ideal}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="grid size-11 shrink-0 place-items-center rounded-full border border-line transition-colors hover:border-magenta hover:text-magenta"
                aria-label="Cerrar"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-mist">Elige el plan que mejor se adapte a ti.</p>
              <CurrencyToggle currency={currency} onChange={onCurrencyChange} />
            </div>

            <ul className="mt-5 grid gap-4 md:grid-cols-3">
              {service.plans.map((plan) => (
                <li
                  key={plan.name}
                  className={`plan-card relative flex flex-col rounded-3xl ${
                    plan.featured
                      ? 'neon-gradient p-px shadow-[0_0_40px_rgba(123,92,255,0.25)]'
                      : 'border border-line bg-ink p-6'
                  }`}
                >
                  <div className={`flex h-full flex-col ${plan.featured ? 'rounded-[23px] bg-ink p-6' : ''}`}>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg text-silver">{plan.name}</h3>
                      {plan.featured && (
                        <span className="neon-gradient rounded-full px-2.5 py-0.5 text-xs font-semibold text-ink">
                          El más pedido
                        </span>
                      )}
                    </div>

                    <p className="mt-5 font-display text-3xl font-bold text-white">{formatPrice(plan.price, currency)}</p>
                    <p className="mt-1 text-sm text-cyan">+ {formatPrice(plan.monthly, currency)} al mes</p>

                    <p className="mt-4 flex items-center gap-2 text-sm text-mist">
                      <Clock className="size-4" /> Entrega en {plan.delivery}
                    </p>

                    <ul className="mt-5 flex-1 space-y-2.5 text-[0.95rem]">
                      {plan.features.map((f) => (
                        <li key={f} className="flex gap-2.5">
                          <Check className="mt-1 size-4 shrink-0 text-magenta" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href={whatsappLink(
                        `Hola Neutro-Lex, me interesa el plan ${plan.name} de ${service.title} (${formatPrice(plan.price, currency)}). ¿Me das más información?`,
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className={`btn mt-7 w-full ${plan.featured ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      <WhatsAppIcon className="size-4" />
                      Pedir este plan
                    </a>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-center text-sm text-mist">
              ¿Necesitas algo distinto?{' '}
              <a
                className="text-silver underline decoration-magenta underline-offset-4 hover:text-white"
                href={mailLink(`Cotización: ${service.title}`, 'Hola Neutro-Lex, quiero cotizar un proyecto: ')}
              >
                Escríbeme por correo
              </a>{' '}
              y armamos un plan a tu medida.
            </p>
          </div>
        </div>
      )}
    </dialog>
  )
}
