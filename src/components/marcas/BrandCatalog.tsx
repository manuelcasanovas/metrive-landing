import { useEffect, useRef, type KeyboardEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { PRODUCT_BRANDS, type PetBrandLine, type ProductBrand } from '../../data/productos'
import { BALANCEADOS_LINES, type BalanceadoLine } from '../../data/empresa'

type TabId = 'todas' | PetBrandLine | 'balanceados'

const BRAND_PARAM = 'marca'
const LEGACY_PARAM = 'linea'

const TABS: Array<{ id: TabId; label: string }> = [
  { id: 'todas', label: 'Todas' },
  { id: 'sabrositos', label: 'Sabrositos' },
  { id: 'criadores', label: 'Criadores' },
  { id: 'sabrofood', label: 'Sabrofood' },
  { id: 'balanceados', label: 'Balanceados Metrive' },
]

const BRAND_INFO: Record<PetBrandLine, { title: string; claim: string }> = {
  sabrositos: {
    title: 'Sabrositos',
    claim: 'Nutrición equilibrada y sabor para perros y gatos.',
  },
  criadores: {
    title: 'Criadores',
    claim: 'Para los que más saben de perros.',
  },
  sabrofood: {
    title: 'Sabrofood',
    claim: 'Nutrición completa y rendidora para todos los días.',
  },
}

function isTabId(v: string | null): v is TabId {
  return TABS.some((t) => t.id === v)
}

function PetCard({ product }: { product: ProductBrand }) {
  const presentations = product.hotspots.filter((h) => h.label.toLowerCase().includes('presentaci') || h.label.toLowerCase().includes('formato'))
  const benefits = product.hotspots.filter((h) => !presentations.includes(h))
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-[0_12px_30px_rgba(28,25,23,0.05)] transition-colors duration-300 hover:border-orange-300/80 sm:rounded-[24px]">
      <div className="relative flex h-40 items-center justify-center bg-gradient-to-b from-crema to-white sm:h-60">
        <div aria-hidden="true" className="absolute h-20 w-20 rounded-full bg-orange-400/25 blur-3xl sm:h-32 sm:w-32" />
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          width={180}
          height={220}
          className="relative h-32 w-auto object-contain sm:h-48 drop-shadow-[0_18px_22px_rgba(28,25,23,0.18)] transition-transform duration-500 group-hover:-translate-y-1"
        />
        <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-metrive-ink sm:left-4 sm:top-4 sm:px-3 sm:py-1 sm:text-[11px] sm:tracking-[0.14em]">
          {BRAND_INFO[product.brand].title}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-6">
        <h3 className="text-sm font-bold leading-tight text-carbon sm:text-lg">{product.name}</h3>
        <p className="mt-0.5 line-clamp-2 text-xs text-carbon-soft sm:text-sm">{product.subtitle}</p>
        <p className="mt-2 inline-flex w-fit rounded-full bg-carbon px-2 py-0.5 text-[10px] font-semibold text-white sm:mt-3 sm:px-2.5 sm:py-1 sm:text-[11px]">
          {product.stage}
        </p>
        {/* Benefits are dropped on the 2-column mobile grid; the 3D showcase above covers them */}
        <ul className="mt-5 hidden space-y-2 sm:block">
          {benefits.map((b) => (
            <li key={b.id} className="flex gap-2 text-sm text-carbon-soft">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-metrive-ink" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-carbon">{b.metric}</strong> · {b.detail}
              </span>
            </li>
          ))}
        </ul>
        {presentations.length > 0 && (
          <div className="mt-auto pt-3 sm:pt-5">
            <p className="hidden text-[11px] font-semibold uppercase tracking-[0.16em] text-carbon-soft sm:block">
              Presentaciones
            </p>
            <ul className="flex flex-wrap gap-1.5 sm:mt-2 sm:gap-2">
              {presentations.map((p) => (
                <li
                  key={p.id}
                  title={p.detail}
                  className="rounded-full border border-stone-200 bg-hueso px-2 py-0.5 text-[11px] font-semibold text-carbon sm:px-3 sm:py-1 sm:text-xs"
                >
                  {p.metric}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  )
}

function BalanceadoCard({ line }: { line: BalanceadoLine }) {
  const Icon = line.icon
  return (
    <article className="flex h-full flex-col rounded-[24px] border border-stone-200/90 bg-white p-5 shadow sm:p-6-[0_12px_30px_rgba(28,25,23,0.05)] transition-colors duration-300 hover:border-orange-300/80">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10 text-metrive-ink">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-lg font-bold text-carbon">{line.species}</h3>
      <ul className="mt-3 space-y-2">
        {line.benefits.map((b) => (
          <li key={b} className="flex gap-2 text-sm text-carbon-soft">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-metrive-ink" aria-hidden="true" />
            {b}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-carbon-soft">Etapas</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {line.stages.map((s) => (
            <li key={s} className="rounded-full border border-stone-200 bg-hueso px-2.5 py-1 text-xs font-medium text-carbon">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export function BrandCatalog() {
  const [searchParams, setSearchParams] = useSearchParams()
  // `marca` is the canonical param; `linea` is kept for older links.
  const param = searchParams.get(BRAND_PARAM) ?? searchParams.get(LEGACY_PARAM)
  const active: TabId = isTabId(param) ? param : 'todas'
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const sectionRef = useRef<HTMLElement>(null)

  // Arriving with Balanceados selected: scroll to the catalog. Pet brands scroll to the
  // 3D showcase instead (handled in MarcasPage), since Balanceados has no bag there.
  // Delayed so it runs after App's ScrollManager resets the page to the top.
  useEffect(() => {
    if (param !== 'balanceados') return
    const timeout = window.setTimeout(() => {
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      sectionRef.current?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
    }, 150)
    return () => window.clearTimeout(timeout)
    // Only on mount: tab clicks inside the page must not re-scroll.
  }, [])

  function select(id: TabId, focus = false) {
    const next = new URLSearchParams(searchParams)
    next.delete(LEGACY_PARAM)
    if (id === 'todas') next.delete(BRAND_PARAM)
    else next.set(BRAND_PARAM, id)
    setSearchParams(next, { replace: true, preventScrollReset: true })
    if (focus) tabRefs.current[TABS.findIndex((t) => t.id === id)]?.focus()
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const idx = TABS.findIndex((t) => t.id === active)
    let nextIdx: number | null = null
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % TABS.length
    if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + TABS.length) % TABS.length
    if (e.key === 'Home') nextIdx = 0
    if (e.key === 'End') nextIdx = TABS.length - 1
    if (nextIdx === null) return
    e.preventDefault()
    select(TABS[nextIdx].id, true)
  }

  const showPets = active !== 'balanceados'
  const showBalanceados = active === 'todas' || active === 'balanceados'
  const pets = PRODUCT_BRANDS.filter((p) => active === 'todas' || p.brand === active)
  const brandInfo = active !== 'todas' && active !== 'balanceados' ? BRAND_INFO[active] : null

  return (
    <section
      ref={sectionRef}
      id="catalogo"
      aria-labelledby="catalogo-title"
      className="scroll-mt-24 px-6 pb-24 pt-8 sm:px-10 sm:pb-32"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center text-xs font-semibold uppercase tracking-[0.2em] text-metrive-ink">
              Portafolio completo
            </span>
            <h2
              id="catalogo-title"
              className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-carbon sm:text-4xl"
            >
              Catálogo por línea
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar por marca"
            onKeyDown={onKeyDown}
            className="-mx-6 flex snap-x scroll-px-6 gap-1.5 overflow-x-auto px-6 pb-1 [scrollbar-width:none] md:mx-0 md:gap-1 md:rounded-full md:border md:border-stone-200 md:bg-white md:p-1.5 md:px-1.5"
          >
            {TABS.map((tab, i) => {
              const isActive = tab.id === active
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[i] = el
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isActive}
                  aria-controls="catalogo-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => select(tab.id)}
                  className={`relative min-h-11 shrink-0 snap-start whitespace-nowrap rounded-full px-4 py-2 text-sm md:min-h-0 font-semibold transition-colors ${
                    isActive ? 'text-white' : 'text-carbon-soft hover:text-carbon max-md:border max-md:border-stone-200 max-md:bg-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="catalog-tab-bg"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.35 }}
                      className="absolute inset-0 rounded-full bg-carbon"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div id="catalogo-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-10">
          {brandInfo && (
            <p className="mb-8 font-display text-xl font-bold text-carbon sm:text-2xl">
              <span className="text-metrive-ink">{brandInfo.title}</span> — {brandInfo.claim}
            </p>
          )}

          <AnimatePresence mode="popLayout">
            {showPets && (
              <motion.div
                key={`pets-${active}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
              >
                {active === 'todas' && (
                  <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-carbon-soft">
                    Alimentos para mascotas
                  </h3>
                )}
                <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
                  {pets.map((p) => (
                    <li key={p.id}>
                      <PetCard product={p} />
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="popLayout">
            {showBalanceados && (
              <motion.div
                key={`bal-${active}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className={showPets ? 'mt-16' : ''}
              >
                <div className="mb-6 flex flex-col gap-3 rounded-[24px] bg-carbon p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
                  <div>
                    <h3 className="font-display text-2xl font-extrabold tracking-tight">
                      Alimentos Balanceados Metrive
                    </h3>
                    <p className="mt-1 max-w-[560px] text-sm text-stone-300">
                      Nutrición para producción, formulada por etapa. Planta de línea única para
                      bovinos libre de harinas de origen animal.
                    </p>
                  </div>
                  <Link
                    to="/?depto=Ventas#contacto"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-metrive-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-800"
                  >
                    Consultar a Ventas
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {BALANCEADOS_LINES.map((l) => (
                    <li key={l.id}>
                      <BalanceadoCard line={l} />
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
