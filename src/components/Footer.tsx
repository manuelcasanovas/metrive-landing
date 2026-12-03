export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-200 py-9 text-slate-600 text-[0.9rem]">
      <div className="w-full max-w-[1120px] mx-auto px-6 flex items-center justify-between flex-wrap gap-4">
        <span>© {year} Metrive. Todos los derechos reservados.</span>
        <div className="flex gap-5">
          <a href="#caracteristicas" className="hover:text-slate-900 transition-colors">
            Características
          </a>
          <a href="#empezar" className="hover:text-slate-900 transition-colors">
            Contacto
          </a>
        </div>
      </div>
    </footer>
  )
}
