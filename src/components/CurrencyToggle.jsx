const OPTIONS = [
  { value: 'PEN', label: 'S/' },
  { value: 'USD', label: 'US$' },
]

export default function CurrencyToggle({ currency, onChange, className = '' }) {
  return (
    <div role="group" aria-label="Moneda de los precios" className={`inline-flex rounded-full border border-line bg-ink-2/80 p-1 text-sm ${className}`}>
      {OPTIONS.map((o) => {
        const selected = currency === o.value
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(o.value)}
            className={`rounded-full px-3 py-1 font-semibold transition-colors ${
              selected ? 'neon-gradient text-ink' : 'text-mist hover:text-silver'
            }`}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
