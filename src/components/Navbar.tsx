import { PillNav } from './PillNav'

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[76px] w-full max-w-[1200px] items-center justify-center px-6">
        <PillNav
          items={[
            { label: 'Inicio', href: '#inicio' },
            { label: 'Nosotros', href: '#nosotros' },
            { label: 'Nuestros productos', href: '#productos' },
            { label: 'Contactanos', href: '#contacto' },
          ]}
          defaultActiveIndex={-1}
          theme="light"
          layout="joined"
          itemStyle="plain"
          hoverEffect="fill"
          indicator="none"
          surface="solid"
          barColor="#ffffff"
          highlightColor="#f97316"
          highlightTextColor="#ffffff"
          textColor="#334155"
          collapse="auto"
          ariaLabel="Navegación principal"
        />
      </div>
    </header>
  )
}
