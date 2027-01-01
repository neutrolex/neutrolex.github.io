const OPTIONS = [
  { value: 'PEN', label: 'Soles', short: 'S/' },
  { value: 'USD', label: 'Dólares', short: 'US$' },
]

export default function CurrencyToggle({ currency, onChange }) {
  return (
    <div role="group" aria-label="Moneda de los precios" className="inline-flex shrink-0 rounded-[10px] border border-[#454b66] p-1 text-sm">
      {OPTIONS.map((o) => {
        const selected = currency === o.value
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={selected}
            aria-label={`Ver precios en ${o.label.toLowerCase()}`}
            onClick={() => onChange(o.value)}
            className={`min-h-9 rounded-md px-3.5 font-semibold transition-colors ${
              selected ? 'bg-silver text-ink' : 'text-mist hover:text-white'
            }`}
          >
            {o.short}
          </button>
        )
      })}
    </div>
  )
}
