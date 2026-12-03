export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-200 py-8 text-sm text-slate-500">
      <div className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6">
        <span className="font-semibold tracking-[0.12em] text-slate-800">METRIVE</span>
        <span>Alimentos balanceados · Industria argentina</span>
        <span>© {year} Metrive. Todos los derechos reservados.</span>
      </div>
    </footer>
  )
}
