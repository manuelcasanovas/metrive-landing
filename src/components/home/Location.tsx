import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, MapPin, Phone } from 'lucide-react'
import { PLANTS } from '../../data/empresa'
import { SectionHeading } from '../SectionHeading'
import { ExpandMap, type MapPlace } from '../ui/ExpandMap'

const pad = (n: number) => String(n).padStart(2, '0')

export function Location() {
  const [activeId, setActiveId] = useState(PLANTS[0].id)

  const places = useMemo<MapPlace[]>(
    () => PLANTS.map((p, i) => ({ id: p.id, label: pad(i + 1), title: p.name, coords: p.coords })),
    [],
  )

  return (
    <section
      id="ubicacion"
      aria-labelledby="ubicacion-title"
      className="scroll-mt-24 bg-crema/60 px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          id="ubicacion-title"
          eyebrow="Ubicación"
          title="Dos sedes estratégicas en Salto, Buenos Aires."
          description="En el corazón de la zona núcleo, con acceso directo a las rutas 31 y 191."
        />

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <ol className="order-2 border-y border-carbon/10 lg:order-1" aria-label="Plantas industriales">
            {PLANTS.map((plant, i) => {
              const isActive = plant.id === activeId
              return (
                <motion.li
                  key={plant.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group relative grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 border-carbon/10 py-7 pl-5 not-first:border-t sm:gap-x-7"
                >
                  {/* Indicador de planta activa */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-7 left-0 w-[3px] rounded-full transition-colors duration-300 ${
                      isActive ? 'bg-metrive' : 'bg-transparent group-hover:bg-carbon/15'
                    }`}
                  />

                  <span
                    aria-hidden="true"
                    className={`font-display text-4xl font-extrabold leading-none tabular-nums transition-colors duration-300 sm:text-5xl ${
                      isActive ? 'text-metrive' : 'text-carbon/15'
                    }`}
                  >
                    {pad(i + 1)}
                  </span>

                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-extrabold tracking-tight text-carbon sm:text-2xl">
                      {/* Botón estirado: toda la fila selecciona la planta */}
                      <button
                        type="button"
                        onClick={() => setActiveId(plant.id)}
                        aria-pressed={isActive}
                        className="text-left after:absolute after:inset-0 after:content-[''] hover:text-metrive-ink focus-visible:outline-none group-has-[button:focus-visible]:underline"
                      >
                        {plant.name}
                        <span className="sr-only"> — ver en el mapa</span>
                      </button>
                    </h3>

                    <p className="mt-2 text-xs font-medium uppercase tracking-[0.12em] text-metrive-ink">
                      {plant.activities.join(' · ')}
                    </p>

                    <address className="mt-4 grid gap-2 text-sm not-italic text-carbon sm:grid-cols-2 sm:gap-4">
                      <span className="flex items-start gap-2">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-carbon-soft" aria-hidden="true" />
                        <span>
                          {plant.address}
                          <br />
                          <span className="text-carbon-soft">{plant.city}</span>
                        </span>
                      </span>
                      <span className="flex items-start gap-2">
                        <Phone className="mt-0.5 h-4 w-4 shrink-0 text-carbon-soft" aria-hidden="true" />
                        <a
                          href={plant.phone.href}
                          className="relative z-10 inline-flex min-h-11 items-start font-semibold hover:text-metrive-ink sm:min-h-0"
                        >
                          {plant.phone.label}
                        </a>
                      </span>
                    </address>

                    <a
                      href={plant.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-10 mt-4 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-carbon underline decoration-metrive/40 underline-offset-4 transition-colors hover:text-metrive-ink hover:decoration-metrive-ink sm:min-h-0"
                    >
                      Cómo llegar
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      <span className="sr-only">(abre Google Maps en una pestaña nueva)</span>
                    </a>
                  </div>
                </motion.li>
              )
            })}
          </ol>

          <div className="order-1 lg:sticky lg:top-28 lg:order-2">
            <ExpandMap places={places} activeId={activeId} onSelect={setActiveId} />
          </div>
        </div>
      </div>
    </section>
  )
}
