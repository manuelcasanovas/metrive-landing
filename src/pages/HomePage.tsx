import { useRef } from 'react'
import { MapPin, Mail, Phone, Truck, Factory } from 'lucide-react'
import { HomeHero } from '../components/HomeHero'
import { PawprintTrail } from '../components/PawprintTrail'
import { ProductShowcase3D } from '../components/ProductShowcase3D'

export function HomePage() {
  const trailZoneRef = useRef<HTMLDivElement>(null)

  return (
    <div className="bg-[#FAF7F2] text-[#18181B]">
      {/* Hero + Quiénes somos share the curved pawprint trail */}
      <div ref={trailZoneRef} className="relative overflow-x-clip">
        <HomeHero />
        <PawprintTrail targetRef={trailZoneRef} />

        {/* #quienes-somos (clean layout without right-side cards) */}
        <section id="quienes-somos" className="relative z-10 scroll-mt-24 px-6 py-20 sm:px-10 sm:py-28">
          <div className="mx-auto max-w-[1200px]">
            <div className="max-w-[680px]">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#EA580C]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                Quiénes somos
              </span>
              <h2
                style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[#18181B] sm:text-5xl"
              >
                Trayectoria y compromiso en nutrición animal.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#57534E] sm:text-lg">
                En Metrive formulamos y elaboramos alimentos balanceados pensados para responder a las
                necesidades reales de cada mascota y productor. Combinamos materias primas seleccionadas,
                control de procesos y asesoramiento cercano en todo el país.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* #marcas — 3D Product Showcase immediately below Quiénes somos */}
      <ProductShowcase3D />

      {/* #donde-estamos */}
      <section id="donde-estamos" className="scroll-mt-24 px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-[1200px]">
          <div className="max-w-[600px]">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#EA580C]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
              Dónde estamos
            </span>
            <h2
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
              className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[#18181B] sm:text-5xl"
            >
              Planta productiva y red de distribución.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <article className="rounded-2xl border border-stone-200/80 bg-white/95 p-7 shadow-[0_12px_30px_rgba(24,24,27,0.05)]">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10 text-[#F97316]">
                <Factory className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#18181B]">Planta Industrial</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                Parque Industrial · Provincia de Buenos Aires. Líneas automatizadas de extrusión y
                envasado.
              </p>
            </article>

            <article className="rounded-2xl border border-stone-200/80 bg-white/95 p-7 shadow-[0_12px_30px_rgba(24,24,27,0.05)]">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10 text-[#F97316]">
                <Truck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#18181B]">Centro Logístico</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                Despacho directo a distribuidores, veterinarias y criaderos en todo el territorio
                nacional.
              </p>
            </article>

            <article className="rounded-2xl border border-stone-200/80 bg-white/95 p-7 shadow-[0_12px_30px_rgba(24,24,27,0.05)]">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10 text-[#F97316]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#18181B]">Puntos de Venta</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                Presencia en comercios especializados y forrajerías de GBA, Interior y Litoral.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* #contacto */}
      <section id="contacto" className="scroll-mt-24 px-6 pb-16 pt-16 sm:px-10 sm:pb-24">
        <div className="mx-auto max-w-[1200px] rounded-[28px] border border-stone-200/90 bg-white/95 p-8 shadow-[0_16px_40px_rgba(24,24,27,0.06)] sm:p-14">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#EA580C]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                Contactanos
              </span>
              <h2
                style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[#18181B] sm:text-4xl"
              >
                ¿Querés distribuir Metrive o consultar por líneas?
              </h2>
              <p className="mt-3 max-w-[520px] text-base text-[#57534E]">
                Escribinos y nuestro equipo comercial te asesora sobre presentaciones, volúmenes y
                zonas de entrega.
              </p>
            </div>

            <div className="flex flex-col gap-4 rounded-2xl border border-stone-200/80 bg-[#FAF7F2] p-6">
              <a
                href="mailto:contacto@metrive.com.ar"
                className="inline-flex items-center gap-3 text-sm font-semibold text-[#18181B] transition hover:text-[#EA580C]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#F97316] shadow-sm">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                contacto@metrive.com.ar
              </a>
              <a
                href="tel:+541100000000"
                className="inline-flex items-center gap-3 text-sm font-semibold text-[#18181B] transition hover:text-[#EA580C]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#F97316] shadow-sm">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                +54 11 0000-0000
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="border-t border-stone-200/80 bg-[#FAF7F2] px-6 py-8 text-center text-xs text-[#57534E] sm:px-10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-2 sm:flex-row">
          <span className="font-semibold text-[#18181B]">Metrive · Alimentos Balanceados</span>
          <span>© {new Date().getFullYear()} Metrive. Industria Argentina.</span>
        </div>
      </footer>
    </div>
  )
}
