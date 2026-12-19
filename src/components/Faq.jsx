import { Plus } from 'lucide-react'
import { FAQ } from '../data/content'

export default function Faq() {
  return (
    <section id="preguntas" className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:py-32 md:grid-cols-[0.8fr_1.2fr]">
      <div>
        <h2 className="text-[clamp(1.7rem,4vw,2.9rem)] text-silver">Preguntas frecuentes</h2>
        <p className="mt-4 text-mist">¿No encuentras tu respuesta? Escríbeme y te respondo el mismo día.</p>
      </div>

      <div className="border-t border-line">
        {FAQ.map((item) => (
          <details key={item.q} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg text-silver [&::-webkit-details-marker]:hidden">
              {item.q}
              <Plus className="size-5 shrink-0 text-cyan transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <p className="-mt-1 max-w-[62ch] pb-6 text-mist">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
