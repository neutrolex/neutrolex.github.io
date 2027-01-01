import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { SERVICES, BUILD_TABLE, formatPrice } from '../data/content'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const MAX_DAYS = Math.max(...SERVICES.flatMap((s) => s.plans.map((p) => p.days)))

/** Explica el precio: qué hay que construir en cada servicio y cuánto tiempo lleva cada plan. */
export default function WhyPrice({ currency, reducedMotion }) {
  const root = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion) return
      gsap.from('.time-bar', {
        scaleX: 0,
        duration: 0.9,
        ease: 'power2.out',
        stagger: 0.06,
        scrollTrigger: { trigger: '.time-chart', start: 'top 75%', once: true },
      })
    },
    { scope: root, dependencies: [reducedMotion], revertOnUpdate: true },
  )

  return (
    <section id="por-que" ref={root} className="bg-ink-2">
      <div className="wrap py-20 sm:py-28">
        <h2 className="section-title max-w-[24ch]">Por qué no todo cuesta igual</h2>
        <p className="mt-4 max-w-[62ch] text-lg text-mist">
          Pagas por lo que hay que construir y por el tiempo que lleva. Una página se lee, un sistema guarda tu información y una app, además, se instala
          en cada celular.
        </p>

        <div className="mt-14 grid gap-x-16 gap-y-16 lg:grid-cols-2">
          <div>
            <h3 className="text-xl text-white">Qué hay que construir</h3>
            <table className="mt-5 w-full border-collapse text-left text-[0.95rem]">
              <thead>
                <tr className="align-bottom">
                  <th scope="col" className="pb-3">
                    <span className="sr-only">Trabajo</span>
                  </th>
                  {['Página', 'Sistema', 'App'].map((name, i) => (
                    <th key={name} scope="col" className="pb-3 pl-2 font-semibold sm:pl-4" style={{ color: SERVICES[i].color }}>
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {BUILD_TABLE.map((row) => (
                  <tr key={row.work} className="border-t border-line">
                    <th scope="row" className="py-3 pr-2 font-normal text-silver">
                      {row.work}
                    </th>
                    {row.cells.map((cell, i) => (
                      <td key={i} className={`py-3 pl-2 sm:pl-4 ${cell ? 'font-semibold text-white' : 'text-[#7d849b]'}`}>
                        {cell || 'No'}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="border-t border-line">
                  <th scope="row" className="py-3 pr-2 font-normal text-silver">
                    Precio desde
                  </th>
                  {SERVICES.map((s) => (
                    <td key={s.id} className="py-3 pl-2 font-semibold whitespace-nowrap text-white tabular-nums sm:pl-4">
                      {formatPrice(s.plans[0].price, currency)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <div className="time-chart">
            <h3 className="text-xl text-white">Cuánto tiempo lleva cada plan</h3>
            <div className="mt-5 space-y-7">
              {SERVICES.map((s) => (
                <div key={s.id}>
                  <p className="font-semibold" style={{ color: s.color }}>
                    {s.title}
                  </p>
                  <ul className="mt-2 space-y-2.5">
                    {s.plans.map((p) => (
                      <li key={p.name} className="text-[0.95rem]">
                        <span className="flex justify-between gap-4">
                          <span className="text-silver">
                            {p.name}, <span className="text-mist">{p.delivery}</span>
                          </span>
                          <span className="font-semibold text-white tabular-nums">{formatPrice(p.price, currency)}</span>
                        </span>
                        <span aria-hidden="true" className="mt-1.5 block h-2 bg-line">
                          <span className="time-bar block h-full origin-left" style={{ width: `${(p.days / MAX_DAYS) * 100}%`, background: s.color }} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
