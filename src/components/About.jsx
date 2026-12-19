import Emblem from './Emblem'
import { ABOUT } from '../data/content'

export default function About() {
  return (
    <section id="sobre-mi" className="border-y border-line bg-ink-2">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 sm:py-28 md:grid-cols-[0.8fr_1.2fr]">
        <Emblem className="mx-auto w-[min(70vw,320px)] drop-shadow-[0_0_60px_rgba(58,216,255,0.25)]" />
        <div className="max-w-[60ch]">
          <h2 className="text-[clamp(1.6rem,3.6vw,2.6rem)] text-silver">{ABOUT.title}</h2>
          {ABOUT.paragraphs.map((p) => (
            <p key={p} className="mt-5 text-mist">
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
