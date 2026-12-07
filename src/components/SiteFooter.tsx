import { Link } from 'react-router-dom'
import { BadgeCheck } from 'lucide-react'
import { CLIENT_ACCESS_URL, CONSUMER_LINE, PLANTS, SLOGAN } from '../data/empresa'

const NAV = [
  { label: 'Inicio', to: '/' },
  { label: 'Nosotros', to: '/#nosotros' },
  { label: 'Unidades de negocio', to: '/#unidades' },
  { label: 'Historia', to: '/#historia' },
  { label: 'Ubicación', to: '/#ubicacion' },
  { label: 'Contacto', to: '/#contacto' },
]

const BRANDS = [
  { label: 'Sabrositos', to: '/marcas?marca=sabrositos' },
  { label: 'Criadores', to: '/marcas?marca=criadores' },
  { label: 'Sabrofood', to: '/marcas?marca=sabrofood' },
  { label: 'Hanko', to: '/marcas?marca=hanko' },
  // Not a pet brand on the /marcas wall: its lines live in the Unidades section
  { label: 'Balanceados Metrive', to: '/#unidades' },
]

// Below md each link gets a 44 px tap row; the list spacing then comes from the row height
const linkCls =
  'inline-flex min-h-11 items-center text-sm text-carbon-soft transition-colors hover:text-metrive-ink md:min-h-0'
const phoneCls =
  'inline-flex min-h-11 items-center font-semibold text-carbon hover:text-metrive-ink md:min-h-0'

export function SiteFooter() {
  return (
    <footer className="border-t border-stone-300/60 bg-crema px-6 pt-16 sm:px-10">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-x-6 gap-y-10 pb-14 sm:gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div className="col-span-2 sm:col-span-1">
          <img
            src="/productos/Metrive.jpg"
            alt="Metrive"
            width={140}
            height={40}
            loading="lazy"
            className="h-9 w-auto rounded-md object-contain mix-blend-multiply"
          />
          <p className="mt-4 max-w-[280px] font-display text-lg font-bold leading-snug text-carbon">
            {SLOGAN}.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-carbon/10 bg-white px-3 py-1.5 text-xs font-semibold text-carbon">
            <BadgeCheck className="h-4 w-4 text-metrive-ink" aria-hidden="true" />
            IRAM-ISO 9001:2008 · IQNet
          </p>
        </div>

        <nav aria-label="Secciones">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-carbon">Navegación</h2>
          <ul className="mt-2 md:mt-4 md:space-y-2.5">
            {NAV.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Marcas">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-carbon">Marcas</h2>
          <ul className="mt-2 md:mt-4 md:space-y-2.5">
            {BRANDS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 sm:col-span-1">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-carbon">Contacto</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <span className="block text-carbon-soft">Atención al consumidor (gratuita)</span>
              <a href={CONSUMER_LINE.href} className={phoneCls}>
                {CONSUMER_LINE.label}
              </a>
            </li>
            {PLANTS.map((p) => (
              <li key={p.id}>
                <span className="block text-carbon-soft">{p.address}</span>
                <a href={p.phone.href} className={phoneCls}>
                  {p.phone.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={CLIENT_ACCESS_URL}
                className="inline-flex h-11 items-center rounded-full bg-carbon px-5 text-sm font-semibold md:h-auto md:px-4 md:py-2 md:text-xs text-white transition-colors hover:bg-metrive-ink"
              >
                Acceso Clientes
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1200px] flex-col gap-2 border-t border-stone-300/60 py-6 text-xs text-carbon-soft sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Metrive S.A. Todos los derechos reservados.</span>
        <span>Salto (CP 2741), Buenos Aires · Industria Argentina</span>
      </div>
    </footer>
  )
}
