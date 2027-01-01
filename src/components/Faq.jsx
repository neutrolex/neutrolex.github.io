import { Plus } from 'lucide-react'
import { FAQ } from '../data/content'

export default function Faq() {
  return (
    <section id="preguntas" className="wrap grid gap-x-16 gap-y-10 py-20 sm:py-28 md:grid-cols-[0.7fr_1.3fr]">
      <h2 className="section-title self-start">Preguntas frecuentes</h2>

      <div className="border-t border-line">
        {FAQ.map((item) => (
          <details key={item.q} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-white [&::-webkit-details-marker]:hidden">
              {item.q}
              <Plus className="size-5 shrink-0 text-mist transition-transform duration-200 group-open:rotate-45" />
            </summary>
            <p className="max-w-[64ch] pb-6 text-mist">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
