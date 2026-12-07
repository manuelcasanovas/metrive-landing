import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from 'framer-motion'

export type BrandSlug = 'sabrositos' | 'criadores' | 'sabrofood' | 'hanko' | 'balanceados'

interface Brand {
  slug: BrandSlug
  name: string
  logo: string
  /** Visible artwork inside the PNG canvas (the rest is transparent padding). */
  art: { w: number; h: number }
  /** Rendered height of the full PNG, tuned per logo so they read at a similar visual weight. */
  imgH: number
  /** PNG canvas size; defaults to 600×400 */
  canvas?: { w: number; h: number }
  /** Artwork centre offset from the canvas centre, in source px, when it isn't centred */
  shiftY?: number
}

const DEFAULT_CANVAS = { w: 600, h: 400 }

const BRANDS: Brand[] = [
  {
    slug: 'sabrositos',
    name: 'Sabrositos',
    logo: '/logo-sabrositos.png',
    art: { w: 524, h: 214 },
    imgH: 112,
  },
  {
    slug: 'criadores',
    name: 'Criadores',
    logo: '/logo-criadores.png',
    art: { w: 524, h: 80 },
    imgH: 150,
  },
  {
    slug: 'sabrofood',
    name: 'Sabrofood',
    logo: '/logo-sabrofood.png',
    art: { w: 378, h: 206 },
    imgH: 120,
  },
  {
    slug: 'hanko',
    name: 'Hanko',
    logo: '/productos/logo_hanko.png',
    art: { w: 1557, h: 444 },
    imgH: 122,
    canvas: { w: 2048, h: 1115 },
    shiftY: 28,
  },
  {
    slug: 'balanceados',
    name: 'Alimentos Balanceados Metrive',
    logo: '/logo-metrive-alimentos-balanceados.png',
    art: { w: 452, h: 204 },
    imgH: 112,
  },
]

/** Brands repeated per copy so one copy is wider than any viewport. */
const SET = [...BRANDS, ...BRANDS]

const SPEED_PX_PER_S = 48
/** How fast the ribbon eases to a stop / back to speed (higher = snappier). */
const EASE_RATE = 6

function BrandItem({
  slug,
  name,
  logo,
  art,
  imgH,
  canvas = DEFAULT_CANVAS,
  shiftY = 0,
  hidden,
}: Brand & { hidden?: boolean }) {
  const scale = imgH / canvas.h
  return (
    <li className="flex shrink-0 items-center">
      <Link
        // Balanceados Metrive isn't on the /marcas wall: its lines are in the Unidades section
        to={slug === 'balanceados' ? '/#unidades' : `/marcas?marca=${slug}`}
        aria-hidden={hidden || undefined}
        tabIndex={hidden ? -1 : undefined}
        aria-label={hidden ? undefined : `Ver productos de ${name}`}
        className="group/item flex items-center rounded-lg px-12 py-1 transition-opacity duration-300 group-hover/track:opacity-40 hover:opacity-100! focus-visible:opacity-100! sm:px-16"
      >
        {/* Crop the transparent padding: the window is sized to the artwork, the PNG is centred inside it. */}
        <span
          className="flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover/item:scale-105"
          style={{ width: Math.round(art.w * scale), height: Math.round(art.h * scale) }}
        >
          <img
            src={logo}
            alt={hidden ? '' : name}
            width={canvas.w}
            height={canvas.h}
            loading="lazy"
            draggable={false}
            className="max-w-none"
            style={{ height: imgH, width: 'auto', transform: shiftY ? `translateY(${-shiftY * scale}px)` : undefined }}
          />
        </span>
      </Link>
    </li>
  )
}

export function BrandMarquee() {
  const reduceMotion = useReducedMotion()
  const copyRef = useRef<HTMLUListElement>(null)
  const x = useMotionValue(0)
  const targetSpeed = useRef(1)
  const speed = useRef(1)

  useAnimationFrame((_, delta) => {
    if (reduceMotion) return
    const dt = Math.min(delta, 64) / 1000
    // Ease current speed toward the target so hover pauses/resumes smoothly.
    speed.current += (targetSpeed.current - speed.current) * Math.min(1, EASE_RATE * dt)
    if (Math.abs(speed.current - targetSpeed.current) < 0.002) speed.current = targetSpeed.current
    if (speed.current === 0) return
    const width = copyRef.current?.offsetWidth ?? 0
    if (!width) return
    let next = x.get() - SPEED_PX_PER_S * speed.current * dt
    if (next <= -width) next += width
    x.set(next)
  })

  const pause = () => (targetSpeed.current = 0)
  const resume = () => (targetSpeed.current = 1)

  return (
    <section aria-labelledby="marcas-cinta-title" className="border-y border-carbon/10 bg-hueso py-6 sm:py-8">
      <h2 id="marcas-cinta-title" className="sr-only">
        Nuestras marcas
      </h2>
      <div
        onMouseEnter={pause}
        onMouseLeave={resume}
        onFocus={pause}
        onBlur={resume}
        className={`group/track ${
          reduceMotion ? 'overflow-x-auto' : 'overflow-hidden'
        } [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]`}
      >
        <motion.div style={{ x: reduceMotion ? 0 : x }} className="flex w-max">
          <ul ref={copyRef} className="flex shrink-0 items-center">
            {(reduceMotion ? BRANDS : SET).map((b, i) => (
              // Second half of the set is a visual repeat: keep it out of tab order / a11y tree.
              <BrandItem key={`${b.slug}-${i}`} {...b} hidden={i >= BRANDS.length} />
            ))}
          </ul>
          {!reduceMotion && (
            <ul aria-hidden="true" className="flex shrink-0 items-center">
              {SET.map((b, i) => (
                <BrandItem key={`dup-${b.slug}-${i}`} {...b} hidden />
              ))}
            </ul>
          )}
        </motion.div>
      </div>
    </section>
  )
}
