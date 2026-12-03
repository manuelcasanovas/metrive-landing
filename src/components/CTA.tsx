export function CTA() {
  return (
    <section id="contacto" className="px-6 py-16 sm:py-24">
      <div className="glass-card relative mx-auto max-w-[1200px] overflow-hidden rounded-[28px] px-6 py-14 text-center sm:px-12 sm:py-20">
        <div className="relative">
          <span className="mb-5 inline-block text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">
            METRIVE · ALIMENTOS BALANCEADOS
          </span>
          <h2 className="text-balance mx-auto mb-5 max-w-[720px] text-3xl font-bold tracking-[-0.035em] text-slate-900 sm:text-4xl">
            Una buena nutrición también hace la diferencia.
          </h2>
          <p className="mx-auto mb-8 max-w-[560px] text-lg leading-relaxed text-slate-600">
            Conocé nuestras presentaciones y encontrá el formato que acompaña
            mejor el día a día de tu producción.
          </p>
          <a
            href="#presentaciones"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 font-semibold text-white shadow-[0_0_32px_rgba(249,115,22,0.28)] transition hover:-translate-y-0.5 hover:bg-orange-400"
          >
            Ver presentaciones
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
