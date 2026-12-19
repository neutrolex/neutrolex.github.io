import { Globe, LayoutDashboard, Smartphone, Plus, Check } from 'lucide-react'
import { SERVICES, GUIDE, TERMS, formatPrice } from '../data/content'

const ICONS = { paginas: Globe, sistemas: LayoutDashboard, apps: Smartphone }

export default function Services({ currency, onOpen }) {
  return (
    <section id="servicios" className="relative mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <div className="max-w-2xl">
        <h2 className="text-[clamp(1.7rem,4vw,2.9rem)] text-silver">¿Qué quieres crear?</h2>
        <p className="mt-4 text-mist">
          Elige un servicio para ver qué incluye cada plan y cuánto cuesta. Todos los planes se pueden ajustar a lo que
          necesites.
        </p>
      </div>

      <ul className="mt-14 border-t border-line">
        {SERVICES.map((s) => {
          const Icon = ICONS[s.id]
          const from = Math.min(...s.plans.map((p) => p.price))
          return (
            <li key={s.id} className="border-b border-line">
              <button
                type="button"
                onClick={() => onOpen(s.id)}
                aria-haspopup="dialog"
                className="group relative grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-2 py-8 text-left sm:gap-x-8 sm:py-10 md:grid-cols-[auto_minmax(0,1.1fr)_minmax(0,1fr)_auto]"
              >
                {/* Línea de neón que se enciende al pasar el mouse */}
                <span
                  aria-hidden="true"
                  className="neon-gradient absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />
                <span className="grid size-12 place-items-center rounded-2xl border border-line bg-ink-2 text-cyan transition-colors group-hover:border-cyan/60 sm:size-14">
                  <Icon className="size-6" strokeWidth={1.6} />
                </span>

                <span className="font-display text-[clamp(1.25rem,3vw,2.1rem)] text-silver transition-colors group-hover:text-white">
                  {s.title}
                </span>

                <span className="col-span-3 col-start-1 text-mist md:col-span-1 md:col-start-auto">{s.summary}</span>

                <span className="col-start-3 row-start-1 flex items-center gap-4 md:col-start-auto md:row-start-auto">
                  <span className="hidden text-right lg:block">
                    <span className="block text-xs text-mist">desde</span>
                    <span className="font-display text-lg text-silver">{formatPrice(from, currency)}</span>
                  </span>
                  <span className="grid size-11 place-items-center rounded-full border border-line transition-all group-hover:rotate-90 group-hover:border-magenta group-hover:text-magenta">
                    <Plus className="size-5" />
                    <span className="sr-only">Ver planes de {s.title}</span>
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      {/* Guía rápida para quien no sabe qué elegir */}
      <div className="mt-14">
        <h3 className="text-lg text-silver">¿No sabes cuál necesitas?</h3>
        <ul className="mt-5 flex flex-wrap gap-3">
          {GUIDE.map((g) => (
            <li key={g.serviceId}>
              <button
                type="button"
                onClick={() => onOpen(g.serviceId)}
                aria-haspopup="dialog"
                className="rounded-full border border-line bg-ink-2 px-4 py-2.5 text-left text-[0.95rem] text-mist transition-colors hover:border-cyan hover:text-silver"
              >
                {g.need}
                <span className="ml-2 text-cyan">{SERVICES.find((s) => s.id === g.serviceId).title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Condiciones claras */}
      <ul className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {TERMS.map((t) => (
          <li key={t.title} className="bg-ink p-6">
            <Check className="size-5 text-magenta" />
            <p className="mt-3 font-semibold text-silver">{t.title}</p>
            <p className="mt-1.5 text-[0.95rem] text-mist">{t.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
