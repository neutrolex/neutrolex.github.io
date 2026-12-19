import { Bell, ShoppingBag, TrendingUp, Star, MapPin } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'

// Maquetas de ejemplo (negocio ficticio) que se usan en la sección de ejemplos y en la vista previa de servicios

const BARS = [38, 52, 44, 68, 60, 82, 74]
const DAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

/** Ventana de navegador: ejemplo de página web */
export function BrowserMock() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-[#0e1120] shadow-[0_30px_80px_-20px_rgba(58,216,255,0.35)]">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-magenta/80" />
        <span className="size-2.5 rounded-full bg-violet/80" />
        <span className="size-2.5 rounded-full bg-cyan/80" />
        <span className="ml-3 truncate rounded-full bg-ink px-3 py-1 text-[0.7rem] text-mist">dulcelima.pe</span>
      </div>
      <div className="relative p-5 sm:p-6">
        <div className="absolute -top-10 -right-10 size-40 rounded-full bg-magenta/25 blur-3xl" />
        <p className="font-display text-xs font-semibold tracking-wide text-magenta">Pastelería Dulce Lima</p>
        <p className="mt-2 max-w-[16ch] font-display text-xl leading-tight font-bold text-white sm:text-2xl">Tortas que se roban la fiesta</p>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-mist">
          <MapPin className="size-3.5" /> Miraflores · Delivery a todo Lima
        </p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {['from-magenta/70 to-violet/60', 'from-cyan/60 to-violet/60', 'from-violet/70 to-magenta/50'].map((g) => (
            <div key={g} className={`aspect-square rounded-xl bg-gradient-to-br ${g}`} />
          ))}
        </div>
        <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25d366] px-3.5 py-2 text-xs font-semibold text-white">
          <WhatsAppIcon className="size-3.5" /> Pedir por WhatsApp
        </span>
      </div>
    </div>
  )
}

/** Panel de sistema: ventas del día con gráfico */
export function DashboardMock() {
  return (
    <div className="rounded-2xl border border-line bg-[#0e1120] p-5 shadow-[0_30px_80px_-20px_rgba(123,92,255,0.45)] sm:p-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-mist">Ventas de la semana</p>
        <span className="flex items-center gap-1 rounded-full bg-cyan/15 px-2 py-0.5 text-xs font-semibold text-cyan">
          <TrendingUp className="size-3.5" /> +24%
        </span>
      </div>
      <p className="mt-2 font-display text-3xl font-bold text-white">
        S/ <span className="sales-counter">8,450</span>
      </p>
      <div className="mt-5 flex h-28 items-end gap-2">
        {BARS.map((h, i) => (
          <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
            <div
              className="dash-bar w-full origin-bottom rounded-t-md bg-gradient-to-t from-violet to-cyan"
              style={{ height: `${h}%`, opacity: i === 5 ? 1 : 0.65 }}
            />
            <span className="text-[0.65rem] text-mist">{DAYS[i]}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
        <div className="rounded-xl bg-ink p-3">
          <p className="text-mist">Pedidos hoy</p>
          <p className="mt-1 font-display text-lg font-bold text-silver">37</p>
        </div>
        <div className="rounded-xl bg-ink p-3">
          <p className="text-mist">Stock bajo</p>
          <p className="mt-1 font-display text-lg font-bold text-magenta">3 productos</p>
        </div>
      </div>
    </div>
  )
}

/** Celular: app de pedidos con notificación */
export function PhoneMock() {
  return (
    <div className="relative mx-auto w-[220px]">
      <div className="phone-toast absolute -top-6 -left-10 z-10 flex w-[230px] items-center gap-3 rounded-2xl border border-line bg-ink-2/95 p-3 shadow-xl backdrop-blur sm:-left-16">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-magenta/20 text-magenta">
          <Bell className="size-4" />
        </span>
        <span className="text-xs">
          <span className="block font-semibold text-silver">¡Nuevo pedido!</span>
          <span className="text-mist">Torta de chocolate · S/ 85</span>
        </span>
      </div>
      <div className="rounded-[2.2rem] border border-line bg-[#0e1120] p-2.5 shadow-[0_30px_80px_-20px_rgba(255,63,164,0.45)]">
        <div className="overflow-hidden rounded-[1.7rem] bg-ink">
          <div className="mx-auto mt-2 h-4 w-20 rounded-full bg-[#0e1120]" />
          <div className="p-4">
            <p className="text-xs text-mist">Hola, Ana 👋</p>
            <p className="mt-1 font-display text-base font-bold text-white">¿Qué se te antoja hoy?</p>
            <div className="mt-4 space-y-2.5">
              {[
                ['Torta de chocolate', 'S/ 85', 'from-magenta/70 to-violet/60'],
                ['Cheesecake', 'S/ 70', 'from-cyan/60 to-violet/60'],
                ['Alfajores x12', 'S/ 30', 'from-violet/70 to-magenta/50'],
              ].map(([name, price, g]) => (
                <div key={name} className="flex items-center gap-3 rounded-xl bg-ink-2 p-2">
                  <span className={`size-10 shrink-0 rounded-lg bg-gradient-to-br ${g}`} />
                  <span className="min-w-0 flex-1 text-xs">
                    <span className="block truncate font-semibold text-silver">{name}</span>
                    <span className="flex items-center gap-0.5 text-mist">
                      <Star className="size-3 fill-current text-cyan" /> 4.9
                    </span>
                  </span>
                  <span className="text-xs font-semibold text-silver">{price}</span>
                </div>
              ))}
            </div>
            <span className="neon-gradient mt-4 flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold text-ink">
              <ShoppingBag className="size-3.5" /> Ver mi carrito (2)
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

