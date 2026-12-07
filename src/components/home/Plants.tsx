import { motion } from 'framer-motion'
import { ArrowUpRight, MapPin, Phone } from 'lucide-react'
import { PLANTS } from '../../data/empresa'
import { SectionHeading } from '../SectionHeading'

export function Plants() {
  return (
    <section
      id="plantas"
      aria-labelledby="plantas-title"
      className="scroll-mt-24 bg-crema/60 px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          id="plantas-title"
          eyebrow="Plantas industriales"
          title="Dos sedes estratégicas en Salto, Buenos Aires."
          description="En el corazón de la zona núcleo, con acceso directo a las rutas 31 y 191."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {PLANTS.map((plant, i) => (
            <motion.article
              key={plant.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col rounded-[24px] border border-stone-200/90 bg-white p-7 shadow-[0_12px_32px_rgba(28,25,23,0.05)] sm:p-9"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-carbon-soft">
                Planta {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-carbon">
                {plant.name}
              </h3>

              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Actividades">
                {plant.activities.map((a) => (
                  <li
                    key={a}
                    className="rounded-full bg-orange-500/10 px-3 py-1 text-xs font-medium text-metrive-ink"
                  >
                    {a}
                  </li>
                ))}
              </ul>

              <address className="mt-7 space-y-3 not-italic">
                <p className="flex items-start gap-3 text-sm text-carbon">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-metrive-ink" aria-hidden="true" />
                  <span>
                    {plant.address}
                    <br />
                    <span className="text-carbon-soft">{plant.city}</span>
                  </span>
                </p>
                <p className="flex items-center gap-3 text-sm">
                  <Phone className="h-4 w-4 shrink-0 text-metrive-ink" aria-hidden="true" />
                  <a href={plant.phone.href} className="inline-flex min-h-11 items-center font-semibold text-carbon hover:text-metrive-ink md:min-h-0">
                    {plant.phone.label}
                  </a>
                </p>
              </address>

              <a
                href={plant.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex h-11 w-fit items-center gap-1.5 rounded-full border border-carbon/15 px-5 text-sm font-semibold text-carbon transition-colors hover:border-metrive-ink hover:bg-metrive-ink hover:text-white"
              >
                Cómo llegar
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">(abre Google Maps en una pestaña nueva)</span>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
