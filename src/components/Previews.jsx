import { MapPin, Scissors } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'

/*
  Ejemplos dibujados con negocios ficticios. `level` (1, 2 o 3) es el número del plan:
  cada plan muestra lo que se agrega, para que se entienda a simple vista por qué cuesta más.
  Estilos en previews.css.
*/

/* ── Página web: pastelería ── */

function Cake({ className = '', cream = '#fff4f6', body = '#8a4b2a', berry = '#c4152f' }) {
  return (
    <svg viewBox="0 0 120 110" className={className} aria-hidden="true">
      <ellipse cx="60" cy="98" rx="54" ry="8" fill="#fff" opacity=".85" />
      <path d="M14 58h92v34c0 5-20 8-46 8s-46-3-46-8z" fill={body} />
      <path d="M14 58c0-6 20-10 46-10s46 4 46 10v10c-4 8-9 8-12 1-4 10-11 10-14 1-4 8-10 8-13 0-4 10-11 10-14 0-4 8-10 8-13 0-4 9-11 9-14 0-3 7-8 7-12-1z" fill={cream} />
      <path d="M32 32h56v20c0 4-12 6-28 6s-28-2-28-6z" fill={body} />
      <path d="M32 32c0-4 12-7 28-7s28 3 28 7v7c-3 7-8 7-10 0-3 7-9 7-12 0-3 6-9 6-12 0-3 7-9 7-12 0-2 6-7 6-10 0z" fill={cream} />
      {[40, 53, 67, 80].map((x) => (
        <circle key={x} cx={x} cy={x === 40 || x === 80 ? 27 : 24} r="5.5" fill={berry} />
      ))}
    </svg>
  )
}

function Alfajor() {
  return (
    <svg viewBox="0 0 80 60" aria-hidden="true">
      <ellipse cx="40" cy="42" rx="28" ry="9" fill="#d9a25f" />
      <rect x="12" y="30" width="56" height="9" rx="4" fill="#7c3f1d" />
      <ellipse cx="40" cy="27" rx="28" ry="10" fill="#e9bd80" />
      <ellipse cx="40" cy="25" rx="22" ry="6" fill="#fff" opacity=".8" />
    </svg>
  )
}

function Pie() {
  return (
    <svg viewBox="0 0 80 60" aria-hidden="true">
      <path d="M10 38 62 20c6 4 9 10 9 16L14 46z" fill="#fff8e2" />
      <path d="M10 38 14 46 71 36v8L15 54z" fill="#d9a25f" />
      <path d="M10 38 62 20l3 3-52 19z" fill="#f2c63c" />
    </svg>
  )
}

export function PagePreview({ level }) {
  return (
    <div className="pg" data-part data-level={level}>
      <div className="pg-bar" data-part>
        <i />
        <i />
        <i />
        <span>{level === 1 ? 'Enlace incluido' : 'tunegocio.com'}</span>
      </div>
      <div style={{ position: 'relative' }}>
        <div className="pg-head" data-part>
          <b>Doña Meche</b>
          {level > 1 && (
            <span className="pg-menu">
              <span>Tortas</span>
              <span>Galería</span>
              <span>Nosotros</span>
              <span>Cómo llegar</span>
            </span>
          )}
        </div>
        <div className="pg-hero" data-part>
          <div>
            <p className="pg-title">{level === 3 ? 'La torta es el regalo' : 'Tortas por encargo en Breña'}</p>
            <span className="pg-btn" data-part>
              <WhatsAppIcon /> Hacer mi pedido
            </span>
          </div>
          <Cake className="pg-cake" body={level === 3 ? '#5d2a12' : undefined} berry={level === 3 ? '#ffcf3f' : undefined} />
        </div>
        <div className="pg-items">
          <div className="pg-item" data-part>
            <Cake />
            De chocolate <b>S/ 85</b>
          </div>
          <div className="pg-item" data-part>
            <Pie />
            Pie de limón <b>S/ 60</b>
          </div>
          <div className="pg-item" data-part>
            <Alfajor />
            Alfajores x12 <b>S/ 30</b>
          </div>
        </div>
        {level > 1 && (
          <div className="pg-row">
            <div className="pg-map" data-part>
              <MapPin />
              <span>Cómo llegar</span>
            </div>
            <div className="pg-form">
              Pide tu cotización
              <i data-part>Tu nombre</i>
              <i data-part>¿Para cuántas personas?</i>
              <em data-part>Enviar</em>
            </div>
          </div>
        )}
      </div>
      {level === 3 && (
        <div className="pg-visits" data-part>
          Visitas esta semana <b>214</b>
        </div>
      )}
    </div>
  )
}

/* ── Sistema web: bodega ── */

const MODULES = [
  ['Ventas', 'Inventario', 'Clientes'],
  ['Ventas', 'Inventario', 'Clientes', 'Compras', 'Caja', 'Reportes'],
]
const STOCK = [
  ['Arroz 5 kg', 24, '24.50'],
  ['Aceite 1 L', 3, '9.80'],
  ['Leche en lata', 48, '4.20'],
  ['Azúcar 1 kg', 2, '4.00'],
  ['Fideos 500 g', 31, '3.50'],
]

export function SystemPreview({ level }) {
  const rows = level === 1 ? STOCK : level === 2 ? STOCK.slice(0, 4) : STOCK.slice(0, 3)
  return (
    <div className="sy" data-part>
      {level > 1 && (
        <div className="sy-side" data-part>
          <b>Bodega San Martín</b>
          {MODULES[level - 2].map((m) => (
            <span key={m} className={m === 'Inventario' ? 'on' : ''} data-part>
              {m}
            </span>
          ))}
        </div>
      )}
      <div className="sy-main">
        <div className="sy-top">
          <b>Inventario</b>
          <span data-part>Agregar producto</span>
        </div>
        {level > 1 && (
          <div className="sy-stats">
            <div data-part>
              Vendido hoy <b>S/ 486</b>
            </div>
            <div data-part>
              Ventas <b>32</b>
            </div>
            <div data-part>
              Por agotarse <b className="sy-low">2</b>
            </div>
          </div>
        )}
        {level === 3 && (
          <div className="sy-chart" data-part>
            {[42, 55, 48, 66, 71, 92, 60].map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} data-part />
            ))}
          </div>
        )}
        <div className="sy-table" data-part>
          <div>
            <span>Producto</span>
            <span>Quedan</span>
            <span>Precio</span>
          </div>
          {rows.map(([name, qty, price]) => (
            <div key={name} data-part>
              <span>{name}</span>
              <span className={qty < 5 ? 'sy-low' : ''}>{qty}</span>
              <span>{price}</span>
            </div>
          ))}
        </div>
        <div className="sy-foot">
          <span>{level === 1 ? 'Usuario: Rosa' : 'Rosa, vendedora'}</span>
          {level > 1 && <b>Descargar en Excel</b>}
        </div>
      </div>
    </div>
  )
}

/* ── App móvil: barbería ── */

const CUTS = [
  ['Corte clásico', 20],
  ['Corte y barba', 35],
  ['Afeitado', 18],
  ['Corte de niño', 15],
]

export function AppPreview({ level }) {
  return (
    <div className="ap">
      <div className="ap-phone" data-part>
        <div className="ap-head" data-part>
          <b>Barbería El Tigre</b>
          <span>{level === 1 ? 'Abierto hasta las 9 p. m.' : 'Hola, Luis'}</span>
        </div>
        <div className="ap-body">
          {level === 1 ? (
            <>
              {CUTS.map(([name, price]) => (
                <div key={name} className="ap-cut" data-part>
                  <Scissors />
                  <span>{name}</span>
                  <b>S/ {price}</b>
                </div>
              ))}
              <div className="ap-btn" data-part>
                Escribir por WhatsApp
              </div>
            </>
          ) : (
            <>
              <div className="ap-cut" data-part>
                <Scissors />
                <span>Corte y barba</span>
                <b>S/ 35</b>
              </div>
              <b>¿A qué hora vienes?</b>
              <div className="ap-hours">
                {['3:00', '4:00', '5:00', '6:00', '7:00', '8:00'].map((h) => (
                  <span key={h} className={h === '5:00' ? 'on' : h === '4:00' || h === '7:00' ? 'off' : ''} data-part>
                    {h}
                  </span>
                ))}
              </div>
              <div className="ap-btn" data-part>
                {level === 3 ? 'Pagar S/ 35' : 'Reservar'}
              </div>
              <div className="ap-note" data-part>
                <b>Aviso:</b> tu corte es mañana a las 5:00
              </div>
            </>
          )}
        </div>
      </div>

      {level === 2 && (
        <div className="ap-panel" data-part>
          <p>Reservas de mañana</p>
          {[
            ['Marco', '4:00 p. m.'],
            ['Luis', '5:00 p. m.'],
            ['Diego', '7:00 p. m.'],
          ].map(([name, hour]) => (
            <div key={name} data-part>
              <span>{name}</span>
              <span>{hour}</span>
            </div>
          ))}
        </div>
      )}

      {level === 3 && (
        <div className="ap-phone is-iphone" data-part>
          <div className="ap-head" data-part>
            <b>Barbero en camino</b>
            <span>Llega en 12 minutos</span>
          </div>
          <div className="ap-map" data-part>
            <svg viewBox="0 0 120 120" preserveAspectRatio="none" aria-hidden="true">
              <path d="M18 104 44 52l40 21 20-46" fill="none" stroke="#d92b2b" strokeWidth="4" strokeDasharray="7 5" />
              <circle cx="18" cy="104" r="6" fill="#141a2b" />
              <circle cx="104" cy="27" r="6" fill="#d92b2b" />
            </svg>
          </div>
          <div className="ap-body">
            <div className="ap-cut" data-part>
              <span>Pagado con tarjeta</span>
              <b>S/ 35</b>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const BY_SERVICE = { paginas: PagePreview, sistemas: SystemPreview, apps: AppPreview }

/** Marco que escala el ejemplo al ancho disponible. `sketch` lo dibuja solo con líneas. */
export default function Preview({ serviceId, level, sketch = false, className = '' }) {
  const Mock = BY_SERVICE[serviceId]
  return (
    <div className={`pv ${sketch ? 'pv-sketch' : ''} ${className}`} aria-hidden="true">
      <div className="pv-in">
        <Mock level={level} />
      </div>
    </div>
  )
}
