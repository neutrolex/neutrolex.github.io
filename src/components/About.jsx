import Emblem from './Emblem'
import { ABOUT } from '../data/content'

export default function About() {
  return (
    <section id="sobre-mi" className="bg-ink-2">
      <div className="wrap grid items-center gap-x-16 gap-y-10 py-20 sm:py-28 md:grid-cols-[auto_1fr]">
        <Emblem className="w-[min(46vw,260px)]" />
        <div className="max-w-[62ch]">
          <h2 className="section-title">{ABOUT.title}</h2>
          {ABOUT.paragraphs.map((p) => (
            <p key={p} className="mt-5 text-lg text-silver">
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
