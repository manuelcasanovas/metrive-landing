export function Hero() {
  return (
    <section className="pt-24 pb-20 text-center">
      <div className="w-full max-w-[1120px] mx-auto px-6">
        <span className="inline-block px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-[0.85rem] font-medium text-slate-600 mb-6">
          Modelo base • Vite + React + TS
        </span>
        <h1 className="text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold tracking-[-0.03em] leading-[1.1] max-w-[780px] mx-auto mb-5">
          Construye tu producto digital más rápido
        </h1>
        <p className="text-[1.15rem] text-slate-600 max-w-[600px] mx-auto mb-9">
          Una base limpia, modular y lista para personalizar. Adapta los textos,
          colores y secciones a medida que evoluciona tu proyecto.
        </p>
        <div className="flex gap-3.5 justify-center flex-wrap">
          <a
            href="#empezar"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-[0.95rem] cursor-pointer transition-[background-color,border-color,transform] duration-200 border border-transparent bg-blue-600 text-white hover:bg-blue-700 active:translate-y-px"
          >
            Empezar ahora
          </a>
          <a
            href="#caracteristicas"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-[0.95rem] cursor-pointer transition-[background-color,border-color,transform] duration-200 border border-slate-200 bg-white text-slate-900 hover:bg-slate-50 active:translate-y-px"
          >
            Ver características
          </a>
        </div>
      </div>
    </section>
  )
}
