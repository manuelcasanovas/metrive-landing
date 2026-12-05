import { type RefObject } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'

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

const TOTAL_PAWS = 16

const WAYPOINTS: Array<[number, number]> = [
  [12, 43], // Starts below "que alimentan tus ganancias" on left side of Hero
  [30, 62], // Diagonal down into Hero -> Quiénes somos transition
  [68, 67], // Gentle horizontal curve above "QUIÉNES SOMOS" toward center-right
  [103, 94], // Curves diagonally down to exit off bottom-right edge at Quiénes somos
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

const PAW_STEPS: PawStepConfig[] = Array.from({ length: TOTAL_PAWS }, (_, index) => {
  const t = index / (TOTAL_PAWS - 1)
  const pt = getSCurvePoint(t)
  const nextPt = getSCurvePoint(Math.min(t + 0.02, 1))
  const dx = nextPt.x - pt.x
  const dy = nextPt.y - pt.y
  const tangentDeg = (Math.atan2(dy * 1.15, dx) * 180) / Math.PI

  const isLeftPaw = index % 2 === 0
  const gaitPerp = isLeftPaw ? -1.3 : 1.3
  const rad = (tangentDeg * Math.PI) / 180
  const xPercent = pt.x - Math.sin(rad) * gaitPerp
  const yPercent = pt.y + Math.cos(rad) * gaitPerp

  return {
    index,
    xPercent,
    yPercent,
    rotateDeg: 90 + tangentDeg + (isLeftPaw ? -6 : 6),
    start: t * 0.56,
  }
})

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
  const peak = Math.min(enter + 0.05, 0.92)
  const holdEnd = Math.min(enter + 0.2, 0.96)
  const exit = Math.min(enter + 0.36, 1)

  const opacity = useTransform(scrollYProgress, [enter, peak, holdEnd, exit], [0, 0.92, 0.92, 0])
  const scale = useTransform(scrollYProgress, [enter, peak], [0.65, 1])

  return (
    <motion.div
      style={{
        left: `${step.xPercent}%`,
        top: `${step.yPercent}%`,
        rotate: step.rotateDeg,
        opacity,
        scale,
      }}
      className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-[#1C1917] drop-shadow-[0_1px_6px_rgba(255,255,255,0.6)]"
    >
      <DogPawSvg className="h-10 w-10 sm:h-12 sm:w-12" />
    </motion.div>
  )
}

export function PawprintTrail({ targetRef }: { targetRef: RefObject<HTMLDivElement | null> }) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end center'],
  })

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
      {PAW_STEPS.map((step) => (
        <PawPrintItem key={step.index} step={step} scrollYProgress={scrollYProgress} />
      ))}
    </div>
  )
}
