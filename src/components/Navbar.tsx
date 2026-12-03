export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-slate-200">
      <div className="w-full max-w-[1120px] mx-auto px-6 flex items-center justify-between h-[72px]">
        <a href="#" className="text-xl font-bold tracking-[-0.02em]">
          Metrive
        </a>

        <nav className="hidden sm:flex items-center gap-7" aria-label="Navegación principal">
          <a
            href="#caracteristicas"
            className="text-[0.95rem] text-slate-600 font-medium hover:text-slate-900 transition-colors"
          >
            Características
          </a>
          <a
            href="#empezar"
            className="text-[0.95rem] text-slate-600 font-medium hover:text-slate-900 transition-colors"
          >
            Empezar
          </a>
        </nav>

        <a
          href="#empezar"
          className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-[0.95rem] cursor-pointer transition-[background-color,border-color,transform] duration-200 border border-transparent bg-blue-600 text-white hover:bg-blue-700 active:translate-y-px"
        >
          Comenzar
        </a>
      </div>
    </header>
  )
}
