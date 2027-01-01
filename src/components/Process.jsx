import { PROCESS, PROCESS_NOTE } from '../data/content'

/** Pasos del trabajo, con lo que se paga en cada uno. */
export default function Process() {
  return (
    <section id="proceso" className="wrap py-20 sm:py-28">
      <h2 className="section-title">Cómo trabajamos y cuándo pagas</h2>

      <ol className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
        {PROCESS.map((step, i) => (
          <li key={step.title} className="flex flex-col border-t-2 border-silver pt-5">
            <h3 className="text-xl text-white">
              {i + 1}. {step.title}
            </h3>
            <p className="mt-2 mb-4 text-mist">{step.text}</p>
            <p className="mt-auto font-semibold text-white">{step.pay}</p>
          </li>
        ))}
      </ol>

      <p className="mt-12 max-w-[62ch] text-lg text-silver">{PROCESS_NOTE}</p>
    </section>
  )
}
