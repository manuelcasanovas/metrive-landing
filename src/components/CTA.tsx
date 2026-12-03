export function CTA() {
  return (
    <section id="empezar" className="py-[88px] text-center">
      <div className="w-full max-w-[1120px] mx-auto px-6">
        <div className="bg-slate-50 border border-slate-200 rounded-[20px] py-14 px-6">
          <h2 className="text-[2rem] font-bold tracking-[-0.02em] mb-3">
            ¿Listo para personalizar esta landing?
          </h2>
          <p className="text-slate-600 max-w-[520px] mx-auto mb-7">
            Podemos modificar la paleta, tipografía, secciones o agregar nuevas
            funcionalidades paso a paso.
          </p>
          <a
            href="#"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-[0.95rem] cursor-pointer transition-[background-color,border-color,transform] duration-200 border border-transparent bg-blue-600 text-white hover:bg-blue-700 active:translate-y-px"
          >
            Solicitar demo
          </a>
        </div>
      </div>
    </section>
  )
}
