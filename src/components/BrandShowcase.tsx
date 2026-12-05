import { useLayoutEffect, useMemo, useRef, useState, type MouseEvent } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import {
  Award,
  Beef,
  Bone,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Factory,
  FlaskConical,
  HeartPulse,
  Leaf,
  Package,
  ShieldCheck,
  Sparkles,
  Wheat,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import {
  BRANDS,
  PRODUCTS,
  getBrand,
  type BrandId,
  type HotspotIcon,
  type Product,
  type ProductHotspot,
} from '../data/productos'

const ICONS: Record<HotspotIcon, LucideIcon> = {
  protein: Beef,
  package: Package,
  heart: HeartPulse,
  shield: ShieldCheck,
  sparkles: Sparkles,
  leaf: Leaf,
  bone: Bone,
  flask: FlaskConical,
  factory: Factory,
  wheat: Wheat,
  award: Award,
  zap: Zap,
}

const DISPLAY_FONT = { fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }
const INK = '#18181B'
const MUTED = '#57534E'

/** How much the centered bag grows when the detail view takes over */
const DETAIL_SCALE = 1.18

type Slot = -2 | -1 | 0 | 1 | 2 | 3

function getSlot(index: number, active: number, total: number): Slot {
  const diff = (index - active + total) % total
  if (diff === 0) return 0
  if (diff === 1) return 1
  if (diff === 2) return 2
  if (diff === total - 1) return -1
  if (diff === total - 2) return -2
  return 3 // parked out of view
}

interface StageSize {
  w: number
  h: number
}

function useElementSize<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [size, setSize] = useState<StageSize>({ w: 1200, h: 460 })

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setSize({ w: el.clientWidth, h: el.clientHeight })
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return [ref, size] as const
}

/** Geometry for the stage: bag box size, lineup offsets and annotation layout */
function useStageGeometry({ w, h }: StageSize) {
  return useMemo(() => {
    const isDesktop = w >= 768
    const bag = isDesktop
      ? Math.max(220, Math.min(h * 0.8, w * 0.3, 390))
      : Math.max(170, Math.min(w * 0.6, h * 0.82, 300))
    const cx = w / 2
    const cy = h / 2
    const lineup = {
      inner: Math.min(bag * 0.92, w * 0.23),
      outer: Math.min(bag * 1.62, w * 0.37),
    }
    // Visible half-width of the bag in the detail view (images carry side padding)
    const bagHalf = bag * 0.5 * DETAIL_SCALE * 0.72
    const blockW = w >= 1100 ? 236 : 196
    const gap = w >= 1100 ? 96 : 56
    const leftX = Math.max(12, cx - bagHalf - gap - blockW)
    const rightX = Math.min(w - blockW - 12, cx + bagHalf + gap)
    const topY = cy - bag * 0.4
    const bottomY = cy + bag * 0.1
    return { isDesktop, bag, cx, cy, lineup, blockW, leftX, rightX, topY, bottomY }
  }, [w, h])
}

type Geometry = ReturnType<typeof useStageGeometry>

function hotspotLayout(hotspot: ProductHotspot, product: Product, g: Geometry) {
  const isLeft = hotspot.slot.startsWith('left')
  const isTop = hotspot.slot.endsWith('top')
  const x = isLeft ? g.leftX : g.rightX
  const y = isTop ? g.topY : g.bottomY
  const span = g.bag * product.imageScale * DETAIL_SCALE
  const anchorX = g.cx + (hotspot.anchor.x - 0.5) * span
  const anchorY = g.cy + (hotspot.anchor.y - 0.5) * span
  // Connector starts at the inner edge of the text block, level with the metric
  const startX = isLeft ? x + g.blockW + 10 : x - 10
  const startY = y + 22
  const elbowX = startX + (anchorX - startX) * 0.55
  return {
    isLeft,
    x,
    y,
    anchorX,
    anchorY,
    path: `M ${startX} ${startY} L ${elbowX} ${startY} L ${anchorX} ${anchorY}`,
    startX,
    startY,
  }
}

export function BrandShowcase() {
  const sectionRef = useRef<HTMLElement>(null)
  const [stageRef, stageSize] = useElementSize<HTMLDivElement>()
  const g = useStageGeometry(stageSize)
  const reduceMotion = useReducedMotion()

  const [activeIndex, setActiveIndex] = useState(2)
  const [hovered, setHovered] = useState<string | null>(null)
  const [inDetail, setInDetail] = useState(false)

  const product = PRODUCTS[activeIndex]
  const brand = getBrand(product.brandId)
  const brandProducts = PRODUCTS.filter((p) => p.brandId === brand.id)
  const variantIndex = brandProducts.findIndex((p) => p.id === product.id)

  // ── Scroll choreography ────────────────────────────────────────────────
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 })

  /** 0 = brand lineup, 1 = product detail */
  const detail = useTransform(progress, [0.1, 0.42], [0, 1], { clamp: true })
  const annotations = useTransform(progress, [0.36, 0.56], [0, 1], { clamp: true })

  useMotionValueEvent(detail, 'change', (v) => {
    const next = v > 0.5
    if (next !== inDetail) setInDetail(next)
  })

  const overviewOpacity = useTransform(detail, [0, 0.55], [1, 0])
  const overviewY = useTransform(detail, [0, 1], [0, -48])
  const detailHeaderOpacity = useTransform(detail, [0.5, 1], [0, 1])
  const detailHeaderY = useTransform(detail, [0.5, 1], [16, 0])
  const centerScale = useTransform(detail, [0, 1], [1, DETAIL_SCALE])
  const sideOpacity = useTransform(detail, [0, 0.7], [1, 0])
  const innerPush = useTransform(detail, [0, 1], [0, g.lineup.inner * 0.9])
  const outerPush = useTransform(detail, [0, 1], [0, g.lineup.outer * 0.7])
  const innerPushNeg = useTransform(innerPush, (v) => -v)
  const outerPushNeg = useTransform(outerPush, (v) => -v)
  const hintOpacity = useTransform(detail, [0, 0.25], [1, 0])
  const mobileCardsOpacity = useTransform(annotations, [0.2, 1], [0, 1])

  // ── Pointer tilt (fades out in the detail view so the lines stay pinned) ──
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const tiltFactor = useTransform(detail, [0, 0.6], [1, 0])
  const rawTiltY = useTransform([pointerX, tiltFactor], ([x, f]: number[]) => x * 18 * f)
  const rawTiltX = useTransform([pointerY, tiltFactor], ([y, f]: number[]) => -y * 12 * f)
  const tiltY = useSpring(rawTiltY, { stiffness: 160, damping: 20, mass: 0.6 })
  const tiltX = useSpring(rawTiltX, { stiffness: 160, damping: 20, mass: 0.6 })

  function handlePointerMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  function handlePointerLeave() {
    pointerX.set(0)
    pointerY.set(0)
  }

  function step(dir: 1 | -1) {
    setHovered(null)
    setActiveIndex((i) => (i + dir + PRODUCTS.length) % PRODUCTS.length)
  }

  function selectProduct(id: string) {
    const idx = PRODUCTS.findIndex((p) => p.id === id)
    if (idx >= 0) {
      setHovered(null)
      setActiveIndex(idx)
    }
  }

  function selectBrand(id: BrandId) {
    if (id === brand.id) return
    const first = PRODUCTS.find((p) => p.brandId === id)
    if (first) selectProduct(first.id)
  }

  function pushFor(slot: Slot): MotionValue<number> | number {
    if (slot === -1) return innerPushNeg
    if (slot === 1) return innerPush
    if (slot === -2) return outerPushNeg
    if (slot === 2) return outerPush
    return 0
  }

  const slotConfig = (slot: Slot, tilt: number) => {
    switch (slot) {
      case 0:
        return { x: 0, scale: 1, rotateY: 0, rotateZ: 0, opacity: 1, zIndex: 30 }
      case -1:
        return { x: -g.lineup.inner, scale: 0.64, rotateY: 22, rotateZ: tilt, opacity: 0.95, zIndex: 20 }
      case 1:
        return { x: g.lineup.inner, scale: 0.64, rotateY: -22, rotateZ: tilt, opacity: 0.95, zIndex: 20 }
      case -2:
        return { x: -g.lineup.outer, scale: 0.46, rotateY: 30, rotateZ: tilt, opacity: 0.75, zIndex: 10 }
      case 2:
        return { x: g.lineup.outer, scale: 0.46, rotateY: -30, rotateZ: tilt, opacity: 0.75, zIndex: 10 }
      default:
        return { x: 0, scale: 0.3, rotateY: 0, rotateZ: 0, opacity: 0, zIndex: 0 }
    }
  }

  return (
    <section
      id="marcas"
      ref={sectionRef}
      aria-label="Nuestras marcas"
      className="relative h-[280vh] scroll-mt-0 text-[#18181B]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col overflow-hidden px-4 pb-5 pt-24 sm:px-8 sm:pt-28">
        {/* Brand-tinted ambient glow; it fades top and bottom into the page background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent, black 22%, black 78%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent, black 22%, black 78%, transparent)',
          }}
        >
          <motion.div
            animate={{ backgroundColor: brand.color }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="absolute left-1/2 top-[58%] h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.16] blur-[140px]"
          />
          {/* Fine grid, a quiet nod to industrial/technical drawings */}
          <div
            className="absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(24,24,27,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,24,27,0.05) 1px, transparent 1px)',
              backgroundSize: '56px 56px',
              maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 72%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 72%)',
            }}
          />
        </div>

        {/* ── Headers: overview headline and product detail share the same slot ── */}
        <div className="relative z-20 mx-auto h-[150px] w-full max-w-[1100px] shrink-0 sm:h-[200px] lg:h-[222px]">
          <motion.div
            style={{ opacity: overviewOpacity, y: overviewY }}
            className="absolute inset-x-0 top-0 flex flex-col items-center text-center"
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#EA580C]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
              Nuestras marcas
            </span>
            <h2
              style={DISPLAY_FONT}
              className="mt-3 text-balance text-[38px] font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-[72px]"
            >
              Alimentos que alimentan{' '}
              <span className="bg-gradient-to-r from-[#EA580C] to-[#F59E0B] bg-clip-text text-transparent">
                tus ganancias
              </span>
            </h2>
            <p className="mt-4 max-w-[520px] text-sm text-[#57534E] sm:text-base">
              Cuatro marcas, una misma planta: del acopio del grano al envase, con calidad
              certificada IRAM-ISO 9001.
            </p>
          </motion.div>

          <motion.div
            style={{ opacity: detailHeaderOpacity, y: detailHeaderY }}
            className="pointer-events-none absolute inset-x-0 top-2 flex flex-col items-center text-center sm:top-6"
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="flex flex-col items-center"
              >
                <span
                  className="inline-flex items-center gap-2 rounded-full border bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] backdrop-blur"
                  style={{ borderColor: `${brand.color}33`, color: brand.color }}
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: brand.color }} />
                  {brand.name}
                  <span className="hidden sm:inline">· {brand.audience}</span>
                </span>
                <h3
                  style={DISPLAY_FONT}
                  className="mt-3 text-balance text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl"
                >
                  {product.name}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#57534E] sm:text-base">
                  {product.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* ── Stage ── */}
        <div
          ref={stageRef}
          onMouseMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
          style={{ perspective: 1400 }}
          className="relative z-10 mx-auto min-h-[200px] w-full max-w-[1240px] flex-1"
        >
          {PRODUCTS.map((p, index) => {
            const slot = getSlot(index, activeIndex, PRODUCTS.length)
            const isCenter = slot === 0
            const cfg = slotConfig(slot, p.tilt)
            const productBrand = getBrand(p.brandId)

            return (
              <motion.div
                key={p.id}
                className="absolute"
                style={{
                  left: g.cx - g.bag / 2,
                  top: g.cy - g.bag / 2,
                  width: g.bag,
                  height: g.bag,
                  x: pushFor(slot),
                  opacity: isCenter ? 1 : slot === 3 ? 0 : sideOpacity,
                  zIndex: cfg.zIndex,
                  transformStyle: 'preserve-3d',
                }}
              >
                <motion.button
                  type="button"
                  tabIndex={isCenter || slot === 3 || inDetail ? -1 : 0}
                  aria-label={isCenter ? p.name : `Ver ${p.name}`}
                  onClick={() => !isCenter && selectProduct(p.id)}
                  initial={false}
                  animate={{
                    x: cfg.x,
                    scale: cfg.scale,
                    rotateY: cfg.rotateY,
                    rotateZ: cfg.rotateZ,
                    opacity: cfg.opacity,
                  }}
                  whileHover={isCenter || inDetail ? undefined : { scale: cfg.scale + 0.05, rotateZ: 0 }}
                  transition={{ type: 'spring', stiffness: 190, damping: 26, mass: 0.9 }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className={`group relative block h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/60 focus-visible:ring-offset-4 focus-visible:ring-offset-transparent ${
                    isCenter ? 'cursor-default' : 'cursor-pointer'
                  } ${inDetail && !isCenter ? 'pointer-events-none' : ''}`}
                >
                  <motion.div
                    style={{
                      scale: isCenter ? centerScale : 1,
                      rotateX: isCenter ? tiltX : 0,
                      rotateY: isCenter ? tiltY : 0,
                      transformStyle: 'preserve-3d',
                    }}
                    className="relative h-full w-full"
                  >
                    {/* Gentle float on the hero bag, off once annotations are pinned to it */}
                    <motion.div
                      animate={
                        isCenter && !inDetail && !reduceMotion ? { y: [-6, 6] } : { y: 0 }
                      }
                      transition={
                        isCenter && !inDetail && !reduceMotion
                          ? { repeat: Infinity, repeatType: 'reverse', duration: 3.2, ease: 'easeInOut' }
                          : { duration: 0.4 }
                      }
                      className="relative h-full w-full"
                    >
                      <img
                        src={p.image}
                        alt={p.imageAlt}
                        draggable={false}
                        style={{ transform: `scale(${p.imageScale})` }}
                        className="h-full w-full select-none object-contain drop-shadow-[0_30px_32px_rgba(24,24,27,0.18)]"
                      />
                    </motion.div>
                    {/* Contact shadow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-[2%] left-1/2 h-5 w-[52%] -translate-x-1/2 rounded-[50%] bg-stone-900/20 blur-xl"
                    />
                  </motion.div>

                  {/* Brand label under side bags in the lineup */}
                  {!isCenter && slot !== 3 && (
                    <span
                      className="pointer-events-none absolute -bottom-10 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-white/90 px-3 py-1 text-[15px] font-semibold opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100 sm:block"
                      style={{ color: productBrand.color }}
                    >
                      {productBrand.name}
                    </span>
                  )}
                </motion.button>
              </motion.div>
            )
          })}

          {/* ── Annotations (desktop) ── */}
          {g.isDesktop && (
            <AnnotationLayer
              key={product.id}
              product={product}
              color={brand.color}
              geometry={g}
              progress={annotations}
              hovered={hovered}
              onHover={setHovered}
              interactive={inDetail}
            />
          )}

          {/* Arrows */}
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Producto anterior"
            className="absolute left-0 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-stone-200/80 bg-white/75 text-stone-600 shadow-sm backdrop-blur-md transition hover:bg-white hover:text-[#EA580C] sm:left-2"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Producto siguiente"
            className="absolute right-0 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-stone-200/80 bg-white/75 text-stone-600 shadow-sm backdrop-blur-md transition hover:bg-white hover:text-[#EA580C] sm:right-2"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* ── Mobile annotations ── */}
        {!g.isDesktop && (
          <motion.div
            style={{ opacity: mobileCardsOpacity }}
            className="relative z-20 mx-auto mt-2 grid w-full max-w-[460px] shrink-0 grid-cols-2 gap-2"
          >
            {product.hotspots.map((h) => {
              const Icon = ICONS[h.icon]
              return (
                <div
                  key={h.id}
                  className="flex items-start gap-2 rounded-xl border border-stone-200/80 bg-white/85 p-2.5 backdrop-blur"
                >
                  <Icon className="mt-0.5 h-4 w-4 shrink-0" style={{ color: brand.color }} aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="truncate text-[10px] font-semibold uppercase tracking-wider text-[#78716C]">
                      {h.label}
                    </p>
                    <p className="text-[13px] font-bold leading-tight text-[#18181B]">{h.metric}</p>
                  </div>
                </div>
              )
            })}
          </motion.div>
        )}

        {/* ── Brand switcher ── */}
        <div className="relative z-30 mx-auto mt-4 flex w-full max-w-[1100px] shrink-0 flex-col items-center gap-3">
          <div
            role="group"
            aria-label="Elegir marca"
            className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-stone-200/80 bg-white/70 p-1 shadow-[0_8px_24px_rgba(24,24,27,0.06)] backdrop-blur-md [scrollbar-width:none]"
          >
            {BRANDS.map((b) => {
              const active = b.id === brand.id
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => selectBrand(b.id)}
                  aria-pressed={active}
                  className="relative flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-2 sm:gap-2 sm:px-4 text-left transition-colors sm:px-4"
                >
                  {active && (
                    <motion.span
                      layoutId="brand-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white shadow-[0_2px_10px_rgba(24,24,27,0.10)] ring-1 ring-stone-200/80"
                    />
                  )}
                  <span
                    className="relative hidden h-2 w-2 shrink-0 rounded-full sm:block"
                    style={{ backgroundColor: b.color, opacity: active ? 1 : 0.55 }}
                  />
                  <span className="relative flex flex-col leading-tight">
                    <span
                      className="text-[12.5px] font-semibold sm:text-sm"
                      style={{ color: active ? INK : MUTED }}
                    >
                      <span className="sm:hidden">{b.shortName ?? b.name}</span>
                      <span className="hidden sm:inline">{b.name}</span>
                    </span>
                    <span className="hidden text-[11px] text-[#78716C] lg:block">{b.audience}</span>
                  </span>
                </button>
              )
            })}
          </div>

          <div className="flex h-6 items-center gap-3 text-xs font-medium text-[#57534E]">
            {brandProducts.length > 1 ? (
              <div className="flex items-center gap-1.5" aria-label="Variedades de la marca">
                {brandProducts.map((bp, i) => (
                  <button
                    key={bp.id}
                    type="button"
                    onClick={() => selectProduct(bp.id)}
                    aria-label={`Ver ${bp.name}`}
                    aria-pressed={i === variantIndex}
                    className="h-1.5 cursor-pointer rounded-full transition-all duration-300"
                    style={{
                      width: i === variantIndex ? 22 : 6,
                      backgroundColor: i === variantIndex ? brand.color : '#D6D3D1',
                    }}
                  />
                ))}
                <span className="ml-1.5 tabular-nums">
                  {variantIndex + 1} / {brandProducts.length} variedades
                </span>
              </div>
            ) : (
              <span className="hidden sm:inline">{brand.tagline}</span>
            )}
            <motion.span
              style={{ opacity: hintOpacity }}
              className="hidden items-center gap-1 text-[#78716C] md:inline-flex"
            >
              · Deslizá para ver la fórmula
              <ChevronDown className="h-3.5 w-3.5 animate-bounce text-[#F97316]" aria-hidden="true" />
            </motion.span>
          </div>
        </div>
      </div>
    </section>
  )
}

interface AnnotationLayerProps {
  product: Product
  color: string
  geometry: Geometry
  progress: MotionValue<number>
  hovered: string | null
  onHover: (id: string | null) => void
  interactive: boolean
}

function AnnotationLayer({
  product,
  color,
  geometry: g,
  progress,
  hovered,
  onHover,
  interactive,
}: AnnotationLayerProps) {
  const lineLength = useTransform(progress, [0, 0.7], [0, 1])
  const textOpacity = useTransform(progress, [0.35, 1], [0, 1])
  const textX = useTransform(progress, [0.35, 1], [10, 0])
  const textXNeg = useTransform(textX, (v) => -v)
  const dotScale = useTransform(progress, [0.55, 0.9], [0, 1])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, delay: 0.15 }}
      className="pointer-events-none absolute inset-0 z-40"
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        width={g.cx * 2}
        height={g.cy * 2}
      >
        {product.hotspots.map((h) => {
          const l = hotspotLayout(h, product, g)
          const isHot = hovered === h.id
          const dim = hovered !== null && !isHot
          return (
            <g key={h.id} style={{ opacity: dim ? 0.3 : 1, transition: 'opacity 250ms' }}>
              <motion.path
                d={l.path}
                fill="none"
                stroke={isHot ? color : '#A8A29E'}
                strokeWidth={isHot ? 1.5 : 1}
                strokeLinejoin="round"
                style={{ pathLength: lineLength }}
              />
              <motion.circle cx={l.startX} cy={l.startY} r={2.5} fill="#A8A29E" style={{ scale: dotScale }} />
            </g>
          )
        })}
      </svg>

      {/* Pulsing hotspot dots pinned on the bag */}
      {product.hotspots.map((h) => {
        const l = hotspotLayout(h, product, g)
        const isHot = hovered === h.id
        return (
          <motion.button
            key={`dot-${h.id}`}
            type="button"
            aria-label={`${h.label}: ${h.metric}`}
            onMouseEnter={() => onHover(h.id)}
            onMouseLeave={() => onHover(null)}
            onFocus={() => onHover(h.id)}
            onBlur={() => onHover(null)}
            style={{ left: l.anchorX - 11, top: l.anchorY - 11, scale: dotScale }}
            className={`absolute flex h-[22px] w-[22px] cursor-pointer ${interactive ? 'pointer-events-auto' : ''} items-center justify-center rounded-full focus:outline-none`}
          >
            <span
              className="absolute inset-0 animate-ping rounded-full opacity-40"
              style={{ backgroundColor: color, animationDuration: '2.4s' }}
            />
            <span
              className="relative h-3 w-3 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(24,24,27,0.12)] transition-transform duration-200"
              style={{ backgroundColor: color, transform: isHot ? 'scale(1.35)' : undefined }}
            />
          </motion.button>
        )
      })}

      {/* Text blocks */}
      {product.hotspots.map((h) => {
        const l = hotspotLayout(h, product, g)
        const Icon = ICONS[h.icon]
        const isHot = hovered === h.id
        const dim = hovered !== null && !isHot
        return (
          <motion.div
            key={`txt-${h.id}`}
            onMouseEnter={() => onHover(h.id)}
            onMouseLeave={() => onHover(null)}
            style={{
              left: l.x,
              top: l.y,
              width: g.blockW,
              opacity: textOpacity,
              x: l.isLeft ? textXNeg : textX,
            }}
            className={`absolute ${interactive ? 'pointer-events-auto' : ''}`}
          >
            <div
              className={`flex gap-3 transition-opacity duration-300 ${dim ? 'opacity-40' : 'opacity-100'} ${
                l.isLeft ? 'flex-row-reverse text-right' : ''
              }`}
            >
              <span
                className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border bg-white/90 transition-colors duration-300"
                style={{
                  borderColor: isHot ? color : 'rgba(214,211,209,0.9)',
                  color: isHot ? color : '#44403C',
                }}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#78716C]">
                  {h.label}
                </p>
                <p
                  style={{ ...DISPLAY_FONT, color: isHot ? color : INK }}
                  className="mt-0.5 text-[22px] font-bold leading-tight tracking-[-0.02em] transition-colors duration-300"
                >
                  {h.metric}
                </p>
                <p className="mt-1 text-[13px] leading-snug text-[#57534E]">{h.detail}</p>
              </div>
            </div>
          </motion.div>
        )
      })}
    </motion.div>
  )
}
