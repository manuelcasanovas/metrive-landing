import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight, Droplets, Factory, PawPrint, ShieldCheck, Warehouse } from 'lucide-react'
import { BALANCEADOS_LINES } from '../../data/empresa'
import { SectionHeading } from '../SectionHeading'
import { PhotoAccordion, type PhotoAccordionItem } from '../ui/photo-accordion'

function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduceMotion = useReducedMotion()
  const [value, setValue] = useState(reduceMotion ? to : 0)

  useEffect(() => {
    if (!inView || reduceMotion) return
    const controls = animate(0, to, {
      duration: 1.4,
      ease: 'easeOut',
      onUpdate: (v) => setValue(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduceMotion, to])

  return (
    <span ref={ref} className="tabular-nums">
      {value.toLocaleString('es-AR')}
      {suffix}
    </span>
  )
}

const OIL_STEPS = ['Recepción', 'Extracción', 'Desgomado · Expeller', 'Despacho']

const chip = 'rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm'
const cta =
  'inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-orange-300 transition-colors hover:text-orange-200'

// To add a photo to a unit, set `image` (path inside src/public) and `imageAlt`.
const UNITS: PhotoAccordionItem[] = [
  {
    id: 'balanceados',
    title: 'Alimentos Balanceados',
    icon: Factory,
    image: '/food_background.webp',
    imageAlt: 'Alimento balanceado extrusado',
    summary:
      'Nutrición formulada por etapa productiva para vacunos de carne y leche, aves, porcinos, ovinos, equinos, conejos y producciones especiales.',
    children: (
      <div className="flex flex-col gap-4">
        <p className="flex items-start gap-2 text-sm text-stone-200">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-orange-300" aria-hidden="true" />
          Planta de línea única para bovinos, libre de harinas de origen animal.
        </p>
        <ul className="hidden flex-wrap gap-1.5 sm:flex" aria-label="Especies atendidas">
          {BALANCEADOS_LINES.slice(0, 6).map((l) => (
            <li key={l.id} className={chip}>
              {l.species}
            </li>
          ))}
        </ul>
        {/* The balanceados lines no longer have a catalog page: route the enquiry to the contact form */}
        <Link to="/#contacto" className={cta}>
          Consultar por balanceados
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    ),
  },
  {
    id: 'mascotas',
    title: 'Alimentos para Mascotas',
    icon: PawPrint,
    image: '/alimento_mascotas.webp',
    imageAlt: 'Alimento balanceado para mascotas',
    summary: 'Extrusados secos para perros y gatos con ingredientes naturales: Sabrositos, Criadores y Sabrofood.',
    children: (
      <Link to="/marcas" className={cta}>
        Ver marcas
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    ),
  },
  {
    id: 'aceitera',
    title: 'Aceitera',
    icon: Droplets,
    image: '/Aceitera.webp',
    imageAlt: 'Planta aceitera',
    summary: 'Aceite de soja desgomado y expeller de producción propia, con almacenaje y despacho en planta.',
    children: (
      <ol className="flex flex-wrap items-center gap-1.5" aria-label="Proceso de la aceitera">
        {OIL_STEPS.map((step, i) => (
          <li key={step} className="flex items-center gap-1.5">
            <span className={chip}>{step}</span>
            {i < OIL_STEPS.length - 1 && <ArrowRight className="h-3 w-3 text-orange-300" aria-hidden="true" />}
          </li>
        ))}
      </ol>
    ),
  },
  {
    id: 'acopio',
    title: 'Acopio de Granos',
    icon: Warehouse,
    image: '/acopio.jpg',
    imageAlt: 'Planta de acopio de granos',
    summary: 'Recepción, acondicionamiento y almacenamiento de materias primas.',
    children: (
      <p>
        <span className="font-display text-5xl font-black tracking-[-0.04em] text-white">
          <CountUp to={120000} />
          <span className="ml-1.5 text-2xl font-extrabold text-orange-300">t</span>
        </span>
        <span className="mt-1 block text-xs font-medium uppercase tracking-[0.16em] text-stone-300">
          Capacidad de almacenamiento
        </span>
      </p>
    ),
  },
]

export function BusinessUnits() {
  return (
    <section
      id="unidades"
      aria-labelledby="unidades-title"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[#E6DCCB] px-6 py-24 sm:px-10 sm:py-32"
    >
      {/* Photo background under a warm sand veil (darker than the page, still light enough for dark text) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: "url('/food_background.webp')" }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[#E6DCCB]/80" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-hueso/70 via-transparent to-[#E6DCCB]"
      />

      <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="lg:sticky lg:top-32"
        >
          <SectionHeading
            id="unidades-title"
            eyebrow="Unidades de negocio"
            title="Cuatro pilares, una cadena integrada."
            description="Cada unidad abastece a la siguiente: el grano que acopiamos se transforma en aceite, expeller y alimentos con trazabilidad completa."
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.08 }}
        >
          <PhotoAccordion items={UNITS} />
        </motion.div>
      </div>
    </section>
  )
}
