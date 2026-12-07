// Adapted from the 21st.dev "How It Works" component.
// Changes: uses framer-motion (already in the project; same API as `motion/react`),
// Metrive palette and fonts instead of blue/purple + Comic Sans, no shadcn tokens,
// and the dashed connector respects prefers-reduced-motion.
import type { CSSProperties } from 'react'
import { LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion'

type ColorTheme = 'orange' | 'crema' | 'carbon'

interface CardColors {
  bg: string
  text: string
  border: string
}

const THEMES: Record<ColorTheme, CardColors> = {
  orange: { bg: 'bg-orange-50', text: 'text-metrive-ink', border: 'border-orange-100' },
  crema: { bg: 'bg-crema', text: 'text-metrive', border: 'border-stone-200' },
  carbon: { bg: 'bg-stone-100', text: 'text-carbon', border: 'border-stone-200' },
}

const Pin = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M16 3a1 1 0 0 1 .117 1.993l-.117 .007v4.764l1.894 3.789a1 1 0 0 1 .1 .331l.006 .116v2a1 1 0 0 1 -.883 .993l-.117 .007h-4v4a1 1 0 0 1 -1.993 .117l-.007 -.117v-4h-4a1 1 0 0 1 -.993 -.883l-.007 -.117v-2a1 1 0 0 1 .06 -.34l.046 -.107l1.894 -3.791v-4.762a1 1 0 0 1 -.117 -1.993l.117 -.007h8z" />
  </svg>
)

interface CardProps {
  number: string
  title: string
  description: string
  colorTheme: ColorTheme
  colors?: CardColors
  className?: string
  rotate?: string
}

const Card = ({ number, title, description, colorTheme, colors, className = '', rotate = '' }: CardProps) => {
  const { bg, text, border } = colors ?? THEMES[colorTheme]

  return (
    <li
      className={`relative w-full list-none transition-transform duration-300 hover:z-30 hover:scale-105 md:w-[236px] ${rotate} ${className}`}
    >
      <div className="rounded-[20px] border border-stone-200/80 bg-white p-1.5 shadow-[0_10px_24px_-6px_rgba(28,25,23,0.18)]">
        <Pin className={`z-20 mx-auto mb-3 h-6 w-6 ${text}`} />
        <div className={`${bg} border ${border} relative flex h-full flex-col overflow-hidden rounded-[13px] p-3`}>
          <span className={`${text} mb-3 font-display text-3xl font-extrabold tabular-nums tracking-tight`}>
            {number}
          </span>
          <h3 className="mb-2 font-display text-xl font-bold leading-none text-carbon">{title}</h3>
          <p className="text-[13px]/5 tracking-tight text-carbon-soft">{description}</p>
        </div>
      </div>
    </li>
  )
}

export interface Step {
  title: string
  description: string
  colorTheme?: ColorTheme
  colors?: CardColors
}

export interface StepPosition {
  className?: string
  rotate?: string
}

export interface HowItWorksProps {
  steps: Step[]
  className?: string
  stepPositions?: StepPosition[]
  /** Accessible label for the list of steps */
  label?: string
  /** Fade the side edges into the page background. Turn off over a photo background. */
  edgeFade?: boolean
}

const DEFAULT_CARD_POSITIONS: StepPosition[] = [
  { className: 'md:absolute md:top-0 md:left-[15%]', rotate: '-rotate-1 md:rotate-6' },
  { className: 'md:absolute md:top-[96px] md:right-[15%]', rotate: 'rotate-1 md:-rotate-6' },
  { className: 'md:absolute md:top-[360px] md:left-[15%]', rotate: '-rotate-1 md:rotate-6' },
  { className: 'md:absolute md:top-[456px] md:right-[10%]', rotate: 'rotate-1 md:-rotate-6' },
  { className: 'md:absolute md:top-[680px] md:left-[15%]', rotate: '-rotate-1 md:rotate-6' },
]

// Connector segments between consecutive cards (viewBox is 1000 wide).
const PATH_SEGMENTS = [
  'M 290 150 C 500 150, 550 270, 710 270', // 1 -> 2
  ' C 850 270, 500 350, 290 450', // 2 -> 3
  ' C 290 600, 550 720, 750 720', // 3 -> 4
  ' C 950 720, 500 800, 290 850', // 4 -> 5
]

// Path coordinates are drawn in this design space; the SVG stretches it to the real height.
const DESIGN_HEIGHT_BY_COUNT = [0, 400, 450, 800, 900, 1130]
/** Vertical compaction applied to the layout (card tops above use the same factor). */
const COMPACT = 0.8

export default function HowItWorks({ steps, className = '', stepPositions, label, edgeFade = true }: HowItWorksProps) {
  const reduceMotion = useReducedMotion()
  const positions = stepPositions ?? DEFAULT_CARD_POSITIONS
  const designHeight = DESIGN_HEIGHT_BY_COUNT[Math.min(steps.length, 5)]
  const height = Math.round(designHeight * COMPACT)
  const pathD = PATH_SEGMENTS.slice(0, Math.max(0, steps.length - 1)).join('')

  return (
    <LazyMotion features={domAnimation}>
      <div className={`relative px-8 max-md:pb-16 max-md:pt-10 md:py-20 ${className}`}>
        {/* Notebook lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'linear-gradient(#1C1917 1px, transparent 1px)',
            backgroundSize: '100% 32px',
            marginTop: '4px',
          }}
        />
        {edgeFade && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-hueso" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-hueso" />
          </>
        )}

        <div className="relative z-10 mx-auto max-w-6xl">
          <ol
            aria-label={label}
            className="relative mx-auto flex h-auto w-full max-w-[1000px] flex-col space-y-8 md:block md:h-[var(--md-height)] md:space-y-0"
            style={{ '--md-height': `${height}px` } as CSSProperties}
          >
            {steps.length > 1 && (
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 z-0 hidden h-full w-full md:block"
                viewBox={`0 0 1000 ${designHeight}`}
                preserveAspectRatio="none"
              >
                <m.path
                  d={pathD}
                  stroke="currentColor"
                  className="text-orange-300"
                  strokeWidth="2"
                  strokeDasharray="8 6"
                  fill="none"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  initial={{ strokeDashoffset: 0 }}
                  animate={reduceMotion ? undefined : { strokeDashoffset: -140 }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                />
              </svg>
            )}

            {steps.map((step, index) => {
              const position = positions[index % positions.length]
              return (
                <Card
                  key={step.title}
                  number={String(index + 1).padStart(2, '0')}
                  title={step.title}
                  description={step.description}
                  colorTheme={step.colorTheme ?? 'orange'}
                  colors={step.colors}
                  rotate={position.rotate}
                  className={position.className}
                />
              )
            })}
          </ol>
        </div>
      </div>
    </LazyMotion>
  )
}
