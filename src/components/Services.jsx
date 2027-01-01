import CurrencyToggle from './CurrencyToggle'
import SketchReveal from './SketchReveal'
import { SERVICES, formatPrice } from '../data/content'

export default function Services({ currency, onCurrencyChange, onOpen, reducedMotion }) {
  return (
    <section id="servicios" className="wrap py-20 sm:py-28">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <h2 className="section-title">Servicios y precios</h2>
          <p className="mt-3 max-w-[56ch] text-mist">
            Toca un plan para ver qué incluye y por qué cuesta eso. Los dibujos son ejemplos con negocios ficticios.
          </p>
        </div>
        <CurrencyToggle currency={currency} onChange={onCurrencyChange} />
      </div>

      {SERVICES.map((s) => (
        <article
          key={s.id}
          id={s.id}
          className="mt-14 grid gap-x-16 gap-y-8 border-t border-line pt-10 sm:mt-20 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:grid-rows-[auto_1fr]"
        >
          <div>
            <h3 className="font-display text-[clamp(1.6rem,3.8vw,2.9rem)] leading-tight font-semibold" style={{ color: s.color }}>
              {s.title}
            </h3>
            <p className="mt-4 max-w-[46ch] text-lg text-silver">{s.what}</p>
          </div>

          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <SketchReveal serviceId={s.id} level={2} color={s.color} reducedMotion={reducedMotion} />
          </div>

          <div>
            <p className="font-semibold text-white">Te sirve si:</p>
            <ul className="mt-2 max-w-[46ch] list-disc space-y-1.5 pl-5 text-mist marker:text-[#5d6480]">
              {s.forYou.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>

            <ul className="mt-8 border-b border-line">
              {s.plans.map((plan, i) => (
                <li key={plan.name} className="border-t border-line">
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => onOpen(s.id, i)}
                    className="group flex w-full items-center justify-between gap-4 py-3.5 text-left"
                  >
                    <span>
                      <span className="block font-semibold text-white underline decoration-[#5d6480] underline-offset-4 group-hover:decoration-white">
                        {plan.name}
                      </span>
                      <span className="text-[0.95rem] text-mist">{plan.delivery}</span>
                    </span>
                    <span className="text-right whitespace-nowrap">
                      <span className="block text-xl font-bold text-white tabular-nums">{formatPrice(plan.price, currency)}</span>
                      <span className="text-[0.95rem] text-mist tabular-nums">+ {formatPrice(plan.monthly, currency)} al mes</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <button type="button" aria-haspopup="dialog" onClick={() => onOpen(s.id)} className="btn btn-light mt-6 w-full sm:w-auto">
              Comparar los 3 planes
            </button>
          </div>
        </article>
      ))}
    </section>
  )
}
