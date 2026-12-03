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
    <section id="caracteristicas" className="features">
      <div className="container">
        <div className="section-header">
          <h2>Todo lo esencial para empezar</h2>
          <p>
            Una arquitectura simple que puedes expandir con nuevas secciones cuando
            lo necesites.
          </p>
        </div>

        <div className="features-grid">
          {FEATURES.map((feature) => (
            <article key={feature.id} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
