import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface FeatureItem {
  id: string
  number: string
  eyebrow: string
  title: string
  description: string
}

const FEATURES: FeatureItem[] = [
  {
    id: 'balanceados',
    number: '01',
    eyebrow: 'NUTRICIÓN',
    title: 'Alimentos balanceados',
    description:
      'Una propuesta nutricional para acompañar las necesidades de cada producción.',
  },
  {
    id: 'presentaciones',
    number: '02',
    eyebrow: 'FORMATOS',
    title: 'Elegí tu presentación',
    description:
      'Bolsas de 25 kg y 40 kg para encontrar el formato adecuado para tu operación.',
  },
  {
    id: 'origen',
    number: '03',
    eyebrow: 'ORIGEN',
    title: 'Industria argentina',
    description:
      'Metrive es una marca argentina de alimentos balanceados para la producción.',
  },
]

function FillingDogBowl() {
  const bowlRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: bowlRef,
    offset: ['start end', 'center center'],
  })

  const moundY = useTransform(scrollYProgress, [0.15, 0.9], [34, 0])
  const moundScaleY = useTransform(scrollYProgress, [0.15, 0.9], [0.2, 1])
  const moundOpacity = useTransform(scrollYProgress, [0.1, 0.35], [0, 1])

  return (
    <div ref={bowlRef} className="relative mx-auto flex w-full max-w-[300px] items-center justify-center">
      {/* Anchor point right inside the bowl opening so falling kibble lands here */}
      <span
        id="metrive-bowl-mouth"
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[48%] h-2 w-2 -translate-x-1/2"
      />
      <svg
        viewBox="0 0 320 220"
        role="img"
        aria-label="Plato de comida para perros llenándose con croquetas Metrive"
        className="h-auto w-full drop-shadow-[0_18px_28px_rgba(15,23,42,0.14)]"
      >
        <defs>
          <linearGradient id="bowl-body" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FB923C" />
            <stop offset="50%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#C2410C" />
          </linearGradient>
          <clipPath id="bowl-interior-clip">
            <path d="M46 112 C46 58, 274 58, 274 112 C274 134, 46 134, 46 112 Z" />
          </clipPath>
        </defs>

        {/* Ground shadow */}
        <ellipse cx="160" cy="196" rx="126" ry="14" fill="#0F172A" opacity="0.12" />

        {/* Back interior rim */}
        <ellipse
          cx="160"
          cy="112"
          rx="114"
          ry="26"
          fill="#7C2D12"
          stroke="#1E293B"
          strokeWidth="4.5"
        />

        {/* Animated kibble mound filling the bowl */}
        <g clipPath="url(#bowl-interior-clip)">
          <motion.g
            style={{
              y: moundY,
              scaleY: moundScaleY,
              opacity: moundOpacity,
              transformOrigin: '160px 128px',
              willChange: 'transform, opacity',
            }}
          >
            <path
              d="M54 126 C78 72, 242 72, 266 126 Z"
              fill="#8C501E"
              stroke="#4A2508"
              strokeWidth="3"
            />
            <circle cx="115" cy="106" r="11" fill="#A86429" stroke="#4A2508" strokeWidth="2.5" />
            <circle cx="145" cy="96" r="12" fill="#C9823B" stroke="#4A2508" strokeWidth="2.5" />
            <circle cx="174" cy="94" r="12" fill="#9A5B25" stroke="#4A2508" strokeWidth="2.5" />
            <circle cx="204" cy="105" r="11" fill="#B46D2E" stroke="#4A2508" strokeWidth="2.5" />
            <circle cx="132" cy="112" r="11" fill="#7C4619" stroke="#4A2508" strokeWidth="2.5" />
            <circle cx="160" cy="108" r="13" fill="#DDA15E" stroke="#4A2508" strokeWidth="2.5" />
            <circle cx="188" cy="112" r="11" fill="#A66227" stroke="#4A2508" strokeWidth="2.5" />
            <circle cx="94" cy="116" r="9" fill="#9A5B25" stroke="#4A2508" strokeWidth="2.5" />
            <circle cx="226" cy="116" r="9" fill="#C9823B" stroke="#4A2508" strokeWidth="2.5" />
          </motion.g>
        </g>

        {/* Front bowl wall */}
        <path
          d="M46 112 C46 134, 274 134, 274 112 L292 178 C292 198, 28 198, 28 178 Z"
          fill="url(#bowl-body)"
          stroke="#1E293B"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />

        {/* Cartoon shine on the bowl */}
        <path
          d="M66 140 L58 172"
          stroke="#FFEDD5"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Cute bone icon on the front of the bowl */}
        <path
          d="M138 158 C132 158, 132 149, 138 149 C141 149, 143 151, 148 151 L172 151 C177 151, 179 149, 182 149 C188 149, 188 158, 182 158 C188 158, 188 167, 182 167 C179 167, 177 165, 172 165 L148 165 C143 165, 141 167, 138 167 C132 167, 132 158, 138 158 Z"
          fill="#FFFFFF"
          stroke="#1E293B"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

export function Features() {
  return (
    <section id="nosotros" className="relative border-y border-slate-200 bg-slate-50 py-24 sm:py-28">
      <div className="relative mx-auto w-full max-w-[1200px] px-6">
        <div className="mb-12 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="max-w-[660px]">
            <span className="mb-4 block text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">
              La propuesta Metrive
            </span>
            <h2 className="text-balance mb-5 text-3xl font-bold tracking-[-0.035em] text-slate-900 sm:text-4xl">
              Lo esencial para acompañar tu producción.
            </h2>
            <p className="max-w-[570px] text-lg leading-relaxed text-slate-600">
              Una marca de alimentos balanceados con presentaciones pensadas para
              las necesidades del trabajo diario.
            </p>
          </div>

          <FillingDogBowl />
        </div>

        <div id="productos" className="grid gap-4 md:grid-cols-3">
          {FEATURES.map((feature) => (
            <article
              key={feature.id}
              id={feature.id === 'presentaciones' ? feature.id : undefined}
              className="glass-card group relative min-h-[260px] overflow-hidden rounded-2xl p-7 transition duration-300 hover:-translate-y-1 hover:border-orange-400/25"
            >
              <div className="mb-10 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-400/20 bg-orange-500/10 font-semibold text-orange-300">
                  {feature.number}
                </span>
                <span className="text-xs font-semibold tracking-[0.16em] text-slate-500">
                  {feature.eyebrow}
                </span>
              </div>
              <h3 className="mb-3 text-xl font-semibold tracking-[-0.02em] text-slate-900">
                {feature.title}
              </h3>
              <p className="leading-relaxed text-slate-600">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
