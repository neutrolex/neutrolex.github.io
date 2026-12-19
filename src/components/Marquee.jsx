import { INDUSTRIES } from '../data/content'

/** Cinta con los rubros a los que ayudo, deslizándose sin fin. */
export default function Marquee() {
  const items = [...INDUSTRIES, ...INDUSTRIES] // duplicado para que el bucle no tenga cortes
  return (
    <div className="marquee relative overflow-hidden border-y border-line bg-ink-2 py-5" aria-label={`Trabajo con: ${INDUSTRIES.join(', ')}`}>
      <div className="marquee-track flex w-max items-center gap-10" aria-hidden="true">
        {items.map((name, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-[clamp(1rem,2.2vw,1.45rem)] font-semibold text-silver/85">
            {name}
            <svg viewBox="0 0 24 24" className="size-4 text-magenta" fill="currentColor">
              <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
            </svg>
          </span>
        ))}
      </div>
      {/* Bordes que se desvanecen */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-ink-2 to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-ink-2 to-transparent sm:w-32" />
    </div>
  )
}
