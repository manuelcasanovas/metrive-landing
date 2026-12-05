import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const ROTATING_WORDS = ['ovinos', 'mascotas', 'vacunos', 'aves', 'porcinos'] as const

function RotatingWordPill() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ROTATING_WORDS.length)
    }, 2200)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <span className="relative inline-flex items-center justify-center overflow-hidden rounded-md bg-[#F97316] px-2.5 py-0.5 align-baseline shadow-sm">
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
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-[#FAF7F2]"
    >
      {/* Crisp background wallpaper */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/productos/hero_wallpaper.avif')" }}
      />

      {/* Soft luminous white veil over the wallpaper */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-white/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FAF7F2]/40 via-[#FAF7F2]/15 to-[#FAF7F2]"
      />
      {/* Subtle left contrast gradient so white text stays crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/35 via-black/10 to-transparent"
      />

      {/* Left-aligned Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 pb-20 pt-28 sm:px-10">
        <div className="max-w-[760px] text-left">
          <h1
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            className="text-6xl font-black tracking-[-0.04em] text-[#F97316] drop-shadow-[0_4px_18px_rgba(0,0,0,0.28)] sm:text-7xl lg:text-[92px]"
          >
            Metrive
          </h1>

          <div className="mt-4 text-2xl font-semibold leading-snug text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.48)] md:text-4xl">
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>Alimentos para</span>
              <RotatingWordPill />
            </p>
            <p className="mt-1">que alimentan tus ganancias</p>
          </div>
        </div>
      </div>
    </section>
  )
}
