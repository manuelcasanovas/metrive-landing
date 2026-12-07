import { motion } from 'framer-motion'
import HowItWorks, { type Step } from '../ui/how-it-works'

const CHAIN: Step[] = [
  {
    title: 'Acopio',
    description: 'Recibimos, limpiamos y acondicionamos el grano en nuestra planta de 120.000 toneladas.',
    colorTheme: 'orange',
  },
  {
    title: 'Aceitera',
    description: 'Extraemos aceite de soja desgomado y expeller a partir de grano propio.',
    colorTheme: 'crema',
  },
  {
    title: 'Extrusión',
    description: 'Desactivado y extrusado de soja de producción propia para nuestras fórmulas.',
    colorTheme: 'carbon',
  },
  {
    title: 'Envasado',
    description: 'Líneas de envasado automáticas y nave de expedición propia.',
    colorTheme: 'orange',
  },
  {
    title: 'Distribución',
    description: 'Abastecemos el mercado local, regional, nacional e internacional.',
    colorTheme: 'crema',
  },
]

export function AboutQuality() {
  return (
    <section
      id="nosotros"
      aria-labelledby="nosotros-title"
      className="relative isolate z-10 scroll-mt-24 overflow-hidden pb-16 pt-16 sm:pb-24 sm:pt-20"
    >
      {/* Photo background under a light veil, blended into the page at top and bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: "url('/Metrive-06.webp')" }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-hueso/80" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-hueso via-transparent to-hueso"
      />
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="mx-auto grid max-w-[1200px] gap-6 px-6 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-carbon-soft/80">
            Quiénes somos
          </p>
          <h2
            id="nosotros-title"
            className="mt-4 text-balance font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-carbon sm:text-6xl"
          >
            Del grano al producto terminado, <span className="text-metrive-ink">desde Salto.</span>
          </h2>
        </div>
        <p className="max-w-md text-base leading-relaxed text-carbon-soft sm:text-lg">
          Empezamos en 1974 limpiando y clasificando cereales. Hoy elaboramos alimento para
          producción animal y para mascotas, y cada etapa del proceso pasa por nuestras propias
          plantas.
        </p>
      </motion.header>

      <HowItWorks steps={CHAIN} label="Etapas de nuestra cadena productiva" className="mt-6" edgeFade={false} />
    </section>
  )
}
