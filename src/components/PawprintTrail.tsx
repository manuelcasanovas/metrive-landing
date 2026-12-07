import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'

interface PawStepConfig {
  index: number
  /** Left position in % */
  xPercent: number
  /** Vertical position in % of the Hero+About wrapper */
  yPercent: number
  /** Forward-facing rotation in degrees */
  rotateDeg: number
  /** Scroll progress start [0..1] */
  start: number
}

const TOTAL_PAWS = 14

/** `ltr`: enters on the left and exits right. `rtl`: walks back from right to left. */
export type TrailDirection = 'ltr' | 'rtl'

/** Lateral distance between left and right paws, in px */
const GAIT_PX = 14

/**
 * Horizontal wave (x %, y % of the trail band), entering left and exiting right.
 * The band holds no content, so the paws never cover any text.
 */
const WAYPOINTS: Array<[number, number]> = [
  [-4, 40],
  [18, 62],
  [40, 38],
  [62, 64],
  [84, 40],
  [104, 58],
]

function catmullRom(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const t2 = t * t
  const t3 = t2 * t
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  )
}

function getSCurvePoint(u: number): { x: number; y: number } {
  const clamped = Math.max(0, Math.min(1, u))
  const segments = WAYPOINTS.length - 1
  const scaled = clamped * segments
  const segIdx = Math.min(Math.floor(scaled), segments - 1)
  const localT = scaled - segIdx

  const p0 = WAYPOINTS[Math.max(0, segIdx - 1)]
  const p1 = WAYPOINTS[segIdx]
  const p2 = WAYPOINTS[Math.min(WAYPOINTS.length - 1, segIdx + 1)]
  const p3 = WAYPOINTS[Math.min(WAYPOINTS.length - 1, segIdx + 2)]

  return {
    x: catmullRom(p0[0], p1[0], p2[0], p3[0], localT),
    y: catmullRom(p0[1], p1[1], p2[1], p3[1], localT),
  }
}

/** Builds the steps for a band of the given pixel size, so angles stay true at any aspect ratio. */
function buildPawSteps(width: number, height: number, direction: TrailDirection): PawStepConfig[] {
  // Right-to-left mirrors the wave horizontally; the tangent (and so each paw's heading) follows.
  const pointAt = (u: number) => {
    const p = getSCurvePoint(u)
    return direction === 'rtl' ? { x: 100 - p.x, y: p.y } : p
  }
  return Array.from({ length: TOTAL_PAWS }, (_, index) => {
    const t = index / (TOTAL_PAWS - 1)
    const pt = pointAt(t)
    const nextPt = pointAt(Math.min(t + 0.02, 1))
    const dxPx = ((nextPt.x - pt.x) / 100) * width
    const dyPx = ((nextPt.y - pt.y) / 100) * height
    const rad = Math.atan2(dyPx, dxPx)
    const tangentDeg = (rad * 180) / Math.PI

    const isLeftPaw = index % 2 === 0
    const gait = isLeftPaw ? -GAIT_PX : GAIT_PX
    const xPercent = pt.x - ((Math.sin(rad) * gait) / width) * 100
    const yPercent = pt.y + ((Math.cos(rad) * gait) / height) * 100

    return {
      index,
      xPercent,
      yPercent,
      rotateDeg: 90 + tangentDeg + (isLeftPaw ? -6 : 6),
      start: 0.15 + t * 0.45,
    }
  })
}

function useElementSize(ref: RefObject<HTMLElement | null>) {
  const [size, setSize] = useState({ width: 1200, height: 200 })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      if (width && height) setSize({ width, height })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return size
}

function DogPawSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M32 30c-9.5 0-16.5 7.5-16.5 15.5 0 5.5 4.2 9.5 9.5 9.5 2.7 0 4.8-1.1 7-1.1s4.3 1.1 7 1.1c5.3 0 9.5-4 9.5-9.5C48.5 37.5 41.5 30 32 30z" />
      <ellipse cx="14" cy="24" rx="5.2" ry="7.2" transform="rotate(-18 14 24)" />
      <ellipse cx="25.5" cy="14.5" rx="5.2" ry="7.5" transform="rotate(-6 25.5 14.5)" />
      <ellipse cx="38.5" cy="14.5" rx="5.2" ry="7.5" transform="rotate(6 38.5 14.5)" />
      <ellipse cx="50" cy="24" rx="5.2" ry="7.2" transform="rotate(18 50 24)" />
    </svg>
  )
}

function PawPrintItem({
  step,
  scrollYProgress,
}: {
  step: PawStepConfig
  scrollYProgress: MotionValue<number>
}) {
  const enter = step.start
  const peak = enter + 0.03
  const holdEnd = enter + 0.1
  const exit = enter + 0.22

  const opacity = useTransform(scrollYProgress, [enter, peak, holdEnd, exit], [0, 0.9, 0.9, 0])
  const scale = useTransform(scrollYProgress, [enter, peak], [0.6, 1])

  return (
    <motion.div
      style={{
        left: `${step.xPercent}%`,
        top: `${step.yPercent}%`,
        rotate: step.rotateDeg,
        opacity,
        scale,
        willChange: 'transform, opacity',
      }}
      className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-carbon drop-shadow-[0_1px_6px_rgba(255,255,255,0.6)]"
    >
      <DogPawSvg className="h-10 w-10 sm:h-12 sm:w-12" />
    </motion.div>
  )
}

/**
 * A content-free band that a paw trail walks across while it scrolls through the viewport.
 * Place it between sections; it reserves its own space so no text is ever covered.
 */
export function PawprintTrail({
  className = '',
  direction = 'ltr',
}: {
  className?: string
  direction?: TrailDirection
}) {
  const bandRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { width, height } = useElementSize(bandRef)
  const steps = useMemo(() => buildPawSteps(width, height, direction), [width, height, direction])
  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ['start end', 'end start'],
  })

  return (
    <div
      ref={bandRef}
      aria-hidden="true"
      className={`pointer-events-none relative h-36 overflow-x-clip sm:h-44 ${className}`}
    >
      {!reduceMotion &&
        steps.map((step) => <PawPrintItem key={step.index} step={step} scrollYProgress={scrollYProgress} />)}
    </div>
  )
}
