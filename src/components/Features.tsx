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

export function Features() {
  return (
    <section id="nosotros" className="relative border-y border-slate-200 bg-slate-50 py-24 sm:py-28">
      <div className="relative mx-auto w-full max-w-[1200px] px-6">
        <div className="mb-12 max-w-[660px]">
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
