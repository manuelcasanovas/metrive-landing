import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const ROTATING_WORDS = ['ovinos', 'mascotas', 'vacunos', 'aves', 'porcinos'] as const

function RotatingWordPill() {
  const [index, setIndex] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return
    const interval = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ROTATING_WORDS.length)
    }, 2200)
    return () => window.clearInterval(interval)
  }, [reduceMotion])

  return (
    <span
      aria-live="off"
      className="relative inline-flex items-center justify-center overflow-hidden rounded-md bg-metrive px-2.5 py-0.5 align-baseline shadow-sm"
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={ROTATING_WORDS[index]}
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -16, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="font-bold leading-tight text-white"
        >
          {ROTATING_WORDS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export function HomeHero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-hueso"
    >
      {/* Hero image: right half on desktop, full-bleed behind content on mobile */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full bg-cover bg-center bg-no-repeat md:w-[55%]"
        style={{ backgroundImage: "url('/productos/hero_image.webp')" }}
      >
        {/* Fade the image's left edge into the page background */}
        <div className="absolute inset-y-0 left-0 hidden w-1/2 bg-gradient-to-r from-hueso via-hueso/60 to-transparent md:block" />
        {/* Mobile: stronger wash so the logo stays readable */}
        <div className="absolute inset-0 bg-hueso/75 md:hidden" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-hueso"
      />

      {/* Left-aligned hero content */}
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 pb-24 pt-32 sm:px-10">
        <div className="mr-auto max-w-[560px] text-left">
          <h1 id="hero-title">
            <img
              src="/metrive_logo.png"
              alt="Metrive"
              width={470}
              height={105}
              className="h-auto w-[280px] sm:w-[380px] lg:w-[460px]"
            />
          </h1>

          <p className="mt-6 flex flex-wrap items-center justify-start gap-x-2 gap-y-1 text-lg font-medium text-carbon-soft md:text-2xl">
            <span>Nutrición de alto rendimiento para</span>
            <RotatingWordPill />
          </p>
        </div>
      </div>

      <a
        href="#nosotros"
        className="absolute bottom-8 left-1/2 z-10 flex min-h-11 -translate-x-1/2 flex-col items-center justify-center gap-1 px-3 text-xs font-medium uppercase tracking-[0.2em] text-carbon-soft"
      >
        Descubrí más
        <ChevronDown className="h-4 w-4 animate-bounce text-metrive" aria-hidden="true" />
      </a>
    </section>
  )
}
