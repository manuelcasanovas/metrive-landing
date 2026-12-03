interface FeatureItem {
  id: string
  icon: string
  title: string
  description: string
}

const FEATURES: FeatureItem[] = [
  {
    id: 'rapido',
    icon: '01',
    title: 'Rápido desde el inicio',
    description:
      'Configuración ligera con Vite y TypeScript para iterar en segundos sin fricción.',
  },
  {
    id: 'modular',
    icon: '02',
    title: 'Componentes modulares',
    description:
      'Cada sección vive en su propio componente para facilitar cambios y mantenimiento.',
  },
  {
    id: 'responsive',
    icon: '03',
    title: 'Diseño adaptable',
    description:
      'Estructura pensada para verse bien en escritorio, tablet y dispositivos móviles.',
  },
]

export function Features() {
  return (
    <section
      id="caracteristicas"
      className="py-20 bg-slate-50 border-t border-b border-slate-200"
    >
      <div className="w-full max-w-[1120px] mx-auto px-6">
        <div className="text-center max-w-[600px] mx-auto mb-12">
          <h2 className="text-[2rem] font-bold tracking-[-0.02em] mb-3">
            Todo lo esencial para empezar
          </h2>
          <p className="text-slate-600">
            Una arquitectura simple que puedes expandir con nuevas secciones cuando
            lo necesites.
          </p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6">
          {FEATURES.map((feature) => (
            <article
              key={feature.id}
              className="bg-white border border-slate-200 rounded-xl p-7"
            >
              <div className="w-10 h-10 rounded-[10px] bg-blue-50 text-blue-600 flex items-center justify-center font-bold mb-4">
                {feature.icon}
              </div>
              <h3 className="text-[1.15rem] font-semibold mb-2">{feature.title}</h3>
              <p className="text-slate-600 text-[0.95rem]">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
