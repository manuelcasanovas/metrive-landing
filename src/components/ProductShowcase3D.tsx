import { useRef, useState, type MouseEvent } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { PRODUCT_BRANDS, type ProductBrandId } from '../data/productos'
import { SpotlightCard } from './SpotlightCard'

type SlotIndex = -2 | -1 | 0 | 1 | 2

function getRelativeSlot(index: number, activeIndex: number, total: number): SlotIndex {
  const diff = (index - activeIndex + total) % total
  if (diff === 0) return 0
  if (diff === 1) return 1
  if (diff === 2) return 2
  if (diff === total - 1) return -1
  return -2
}

const SLOT_CONFIG: Record<
  SlotIndex,
  { x: number; scale: number; rotateY: number; z: number; opacity: number; zIndex: number }
> = {
  0: { x: 0, scale: 1, rotateY: 0, z: 50, opacity: 1, zIndex: 30 },
  [-1]: { x: -225, scale: 0.66, rotateY: 26, z: -60, opacity: 0.88, zIndex: 20 },
  1: { x: 225, scale: 0.66, rotateY: -26, z: -60, opacity: 0.88, zIndex: 20 },
  [-2]: { x: -400, scale: 0.46, rotateY: 38, z: -150, opacity: 0.62, zIndex: 10 },
  2: { x: 400, scale: 0.46, rotateY: -38, z: -150, opacity: 0.62, zIndex: 10 },
}

const EXTENDED_SLIDE_VARIANTS = {
  enter: (dir: number) => ({
    x: dir > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -80 : 80,
    opacity: 0,
  }),
}

export function ProductShowcase3D() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeId, setActiveId] = useState<ProductBrandId>('sabrositos-cachorros')
  const [direction, setDirection] = useState<number>(1)
  const [isExtendedView, setIsExtendedView] = useState(false)

  const activeIndex = PRODUCT_BRANDS.findIndex((b) => b.id === activeId)
  const activeBrand = PRODUCT_BRANDS[activeIndex] ?? PRODUCT_BRANDS[0]

  // Scrollytelling progress across the 250vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextExtended = latest >= 0.28
    if (nextExtended !== isExtendedView) {
      setIsExtendedView(nextExtended)
    }
  })

  // Center bag zooms smoothly forward as user scrolls
  const centerScrollScale = useTransform(scrollYProgress, [0, 0.72], [1, 1.16])
  const centerScrollY = useTransform(scrollYProgress, [0, 0.72], [0, -6])
  const centerShadowScale = useTransform(scrollYProgress, [0, 0.72], [1, 1.2])

  // Side bags slide outward and fade out on scroll
  const leftInnerScrollX = useTransform(scrollYProgress, [0, 0.52], [0, -170])
  const rightInnerScrollX = useTransform(scrollYProgress, [0, 0.52], [0, 170])
  const leftOuterScrollX = useTransform(scrollYProgress, [0, 0.52], [0, -240])
  const rightOuterScrollX = useTransform(scrollYProgress, [0, 0.52], [0, 240])
  const sideScrollOpacity = useTransform(scrollYProgress, [0, 0.42], [1, 0])

  // Editorial Spotlight cards appear around the zoomed center bag
  const cardOpacity = useTransform(scrollYProgress, [0.28, 0.56], [0, 1])
  const cardY = useTransform(scrollYProgress, [0.28, 0.56], [18, 0])
  const cardScale = useTransform(scrollYProgress, [0.28, 0.56], [0.95, 1])

  // Scroll hint fades out early
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0])

  // Cursor 3D tilt for the center bag (perspective: 1200)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  const tiltRotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-14, 14]), {
    stiffness: 180,
    damping: 22,
    mass: 0.6,
  })
  const tiltRotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [11, -11]), {
    stiffness: 180,
    damping: 22,
    mass: 0.6,
  })

  function handleStageMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    pointerX.set(nx)
    pointerY.set(ny)
  }

  function handleStageMouseLeave() {
    pointerX.set(0)
    pointerY.set(0)
  }

  function handleStep(stepDir: 1 | -1) {
    setDirection(stepDir)
    const nextIdx = (activeIndex + stepDir + PRODUCT_BRANDS.length) % PRODUCT_BRANDS.length
    setActiveId(PRODUCT_BRANDS[nextIdx].id)
  }

  function getSideScrollX(slot: SlotIndex) {
    if (slot === -1) return leftInnerScrollX
    if (slot === 1) return rightInnerScrollX
    if (slot === -2) return leftOuterScrollX
    if (slot === 2) return rightOuterScrollX
    return 0
  }

  return (
    <section
      id="marcas"
      ref={containerRef}
      aria-label="Catálogo interactivo 3D de alimentos balanceados Metrive"
      className="relative h-[250vh] text-[#18181B]"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center gap-4 overflow-x-clip px-4 pb-6 pt-20 sm:gap-6 sm:px-8">
        {/* Masked container so the Metrive orange glow fades 100% seamlessly top & bottom */}
        <div
          aria-hidden="true"
          style={{
            maskImage:
              'linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)',
          }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div
            style={{ backgroundColor: 'rgba(249, 115, 22, 0.25)' }}
            className="h-[700px] w-[700px] rounded-full blur-[180px]"
          />
        </div>

        {/* Left & Right subtle navigation arrows (always visible & functional) */}
        <button
          type="button"
          onClick={() => handleStep(-1)}
          aria-label="Marca anterior"
          className="absolute left-4 top-1/2 z-50 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-stone-200/80 bg-white/70 text-stone-600 shadow-sm backdrop-blur-md transition-all hover:bg-white hover:text-orange-600 md:left-8"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => handleStep(1)}
          aria-label="Siguiente marca"
          className="absolute right-4 top-1/2 z-50 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-stone-200/80 bg-white/70 text-stone-600 shadow-sm backdrop-blur-md transition-all hover:bg-white hover:text-orange-600 md:right-8"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Clean Top Editorial Header */}
        <div className="relative z-20 mx-auto flex w-full max-w-[960px] flex-col items-center text-center">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-stone-200/90 bg-white/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#57534E] sm:text-[11px]">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            {activeBrand.category}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeBrand.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
            >
              <h1 className="text-balance text-3xl font-extrabold tracking-[-0.035em] text-[#18181B] sm:text-4xl lg:text-[44px]">
                {activeBrand.name}
              </h1>
              <p className="mt-1 text-sm font-medium text-[#57534E] sm:text-base">
                {activeBrand.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Center 3D Interactive Stage */}
        <div
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          style={{ perspective: 1200, transformStyle: 'preserve-3d' }}
          className="relative z-10 mx-auto flex h-[260px] w-full max-w-[1220px] items-center justify-center sm:h-[330px] lg:h-[370px]"
        >
          {!isExtendedView ? (
            /* Initial View: 5-Bag 3D Lineup with spring rotation/scale on click or arrow */
            <div
              style={{ transformStyle: 'preserve-3d' }}
              className="relative flex h-full w-full items-center justify-center"
            >
              {PRODUCT_BRANDS.map((brand, index) => {
                const slot = getRelativeSlot(index, activeIndex, PRODUCT_BRANDS.length)
                const isCenter = slot === 0
                const cfg = SLOT_CONFIG[slot]

                return (
                  <motion.div
                    key={brand.id}
                    style={{
                      x: getSideScrollX(slot),
                      y: isCenter ? centerScrollY : 0,
                      scale: isCenter ? centerScrollScale : 1,
                      opacity: isCenter ? 1 : sideScrollOpacity,
                      zIndex: cfg.zIndex,
                      transformStyle: 'preserve-3d',
                    }}
                    className="absolute flex flex-col items-center justify-center"
                  >
                    <motion.div
                      animate={isCenter ? { y: [-6, 6] } : { y: 0 }}
                      transition={
                        isCenter
                          ? {
                              repeat: Infinity,
                              repeatType: 'reverse',
                              duration: 3.4,
                              ease: 'easeInOut',
                            }
                          : { duration: 0.3 }
                      }
                      style={{ transformStyle: 'preserve-3d' }}
                      className="relative flex flex-col items-center"
                    >
                      <motion.button
                        type="button"
                        onClick={() => {
                          if (!isCenter) {
                            setDirection(slot > 0 ? 1 : -1)
                            setActiveId(brand.id)
                          }
                        }}
                        aria-label={`Seleccionar ${brand.name}`}
                        aria-pressed={isCenter}
                        initial={false}
                        animate={{
                          x: cfg.x,
                          scale: cfg.scale,
                          rotateY: cfg.rotateY,
                          z: cfg.z,
                          opacity: cfg.opacity,
                        }}
                        whileHover={isCenter ? undefined : { opacity: 0.98, scale: cfg.scale + 0.05 }}
                        transition={{
                          type: 'spring',
                          stiffness: 210,
                          damping: 26,
                          mass: 0.85,
                        }}
                        style={{
                          transformStyle: 'preserve-3d',
                          rotateX: isCenter ? tiltRotateX : 0,
                          rotateY: isCenter ? tiltRotateY : cfg.rotateY,
                        }}
                        className={`group relative cursor-pointer focus:outline-none ${
                          isCenter ? 'pointer-events-auto' : 'max-sm:scale-[0.72]'
                        }`}
                      >
                        <img
                          src={brand.image}
                          alt={brand.imageAlt}
                          draggable={false}
                          className={`h-[215px] w-auto select-none object-contain transition-all duration-300 sm:h-[285px] lg:h-[330px] ${
                            isCenter
                              ? 'drop-shadow-[0_28px_36px_rgba(24,24,27,0.20)]'
                              : 'drop-shadow-[0_18px_24px_rgba(24,24,27,0.14)]'
                          }`}
                        />
                      </motion.button>

                      {/* Natural oval floor contact shadow */}
                      <motion.div
                        aria-hidden="true"
                        animate={{
                          x: cfg.x,
                          scale: isCenter ? 1 : cfg.scale * 0.9,
                          opacity: isCenter ? 0.95 : 0.45,
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 210,
                          damping: 26,
                        }}
                        style={{
                          scale: isCenter ? centerShadowScale : cfg.scale * 0.9,
                        }}
                        className="pointer-events-none -mt-2 h-4 w-[66%] rounded-full bg-stone-900/15 blur-xl"
                      />
                    </motion.div>
                  </motion.div>
                )
              })}
            </div>
          ) : (
            /* Extended View: Unified smooth horizontal carousel slide for active bag + SpotlightCards */
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeBrand.id}
                custom={direction}
                variants={EXTENDED_SLIDE_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.36, ease: 'easeInOut' }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative flex h-full w-full items-center justify-center"
              >
                {/* Center zoomed bag with cursor 3D tilt & gentle float */}
                <motion.div
                  style={{
                    y: centerScrollY,
                    scale: centerScrollScale,
                    transformStyle: 'preserve-3d',
                  }}
                  className="relative z-30 flex flex-col items-center justify-center"
                >
                  <motion.div
                    animate={{ y: [-6, 6] }}
                    transition={{
                      repeat: Infinity,
                      repeatType: 'reverse',
                      duration: 3.4,
                      ease: 'easeInOut',
                    }}
                    style={{
                      transformStyle: 'preserve-3d',
                      rotateX: tiltRotateX,
                      rotateY: tiltRotateY,
                    }}
                    className="relative flex flex-col items-center"
                  >
                    <img
                      src={activeBrand.image}
                      alt={activeBrand.imageAlt}
                      draggable={false}
                      className="h-[215px] w-auto select-none object-contain drop-shadow-[0_28px_36px_rgba(24,24,27,0.20)] sm:h-[285px] lg:h-[330px]"
                    />
                    <motion.div
                      aria-hidden="true"
                      style={{ scale: centerShadowScale }}
                      className="pointer-events-none -mt-2 h-4 w-[66%] rounded-full bg-stone-900/15 blur-xl"
                    />
                  </motion.div>
                </motion.div>

                {/* Desktop SpotlightCards around the center bag */}
                <div className="pointer-events-none absolute inset-0 z-40 hidden md:block">
                  {activeBrand.hotspots.map((hotspot) => (
                    <motion.div
                      key={hotspot.id}
                      style={{
                        opacity: cardOpacity,
                        y: cardY,
                        scale: cardScale,
                      }}
                      className={`pointer-events-auto absolute w-[210px] lg:w-[240px] ${hotspot.positionClass}`}
                    >
                      <SpotlightCard className="px-4 py-3.5">
                        <div
                          className={`mb-1.5 flex items-center gap-2 ${
                            hotspot.align === 'right' ? 'flex-row-reverse justify-end' : ''
                          }`}
                        >
                          <span className="h-2 w-2 shrink-0 rounded-full bg-orange-500" />
                          <span className="h-px w-4 shrink-0 bg-orange-500/50" />
                          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#EA580C]">
                            {hotspot.label}
                          </span>
                        </div>
                        <p className="text-xl font-extrabold tracking-tight text-[#18181B]">
                          {hotspot.metric}
                        </p>
                        <p className="mt-1 text-xs leading-snug text-[#57534E]">{hotspot.detail}</p>
                      </SpotlightCard>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>

        {/* Mobile SpotlightCards (< md) */}
        <div className="relative z-20 grid w-full max-w-[460px] grid-cols-2 gap-2.5 md:hidden">
          {activeBrand.hotspots.map((hotspot) => (
            <SpotlightCard key={hotspot.id} className="p-3 text-left">
              <div className="mb-1 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                <span className="truncate text-[10px] font-semibold uppercase tracking-wider text-[#EA580C]">
                  {hotspot.label}
                </span>
              </div>
              <p className="text-base font-extrabold leading-tight text-[#18181B]">
                {hotspot.metric}
              </p>
              <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#57534E]">
                {hotspot.detail}
              </p>
            </SpotlightCard>
          ))}
        </div>

        {/* Subtle Scroll Cue */}
        <motion.div
          style={{ opacity: scrollHintOpacity }}
          className="relative z-20 hidden items-center gap-1.5 text-xs font-medium tracking-wide text-[#57534E] sm:flex"
        >
          <span>Hacé clic en otro envase o deslizá para ver la fórmula</span>
          <ChevronDown className="h-3.5 w-3.5 animate-bounce text-orange-500" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  )
}
