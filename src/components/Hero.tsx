export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pb-20 pt-16 sm:pb-28 sm:pt-24">
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-14 px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
        <div className="relative z-10 text-center lg:text-left">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-medium text-orange-800">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            Alimentos balanceados · Industria argentina
          </span>
          <h1 className="text-balance mx-auto mb-6 max-w-[680px] text-4xl font-extrabold leading-[1.08] tracking-[-0.04em] text-slate-900 sm:text-5xl lg:mx-0 lg:text-6xl">
            Alimentan sus ganancias.
          </h1>
          <p className="mx-auto mb-9 max-w-[560px] text-lg leading-relaxed text-slate-600 sm:text-xl lg:mx-0">
            Alimentos balanceados Metrive para acompañar el desarrollo de cada
            producción, con el respaldo de una marca argentina.
          </p>
          <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
            <a
              href="#productos"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 font-semibold text-white shadow-[0_0_32px_rgba(249,115,22,0.28)] transition hover:-translate-y-0.5 hover:bg-orange-400"
            >
              Conocé nuestros productos
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="#presentaciones"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-semibold text-slate-800 transition hover:border-orange-400 hover:bg-orange-50"
            >
              Ver presentaciones
            </a>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-4 border-t border-slate-200 pt-6 text-sm text-slate-600 lg:justify-start">
            <span><strong className="text-slate-900">25 kg</strong> · presentación</span>
            <span><strong className="text-slate-900">40 kg</strong> · presentación</span>
            <span><strong className="text-slate-900">Argentina</strong> · origen</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[620px]">
          <div className="glass-card relative overflow-hidden rounded-[20px] p-3 shadow-lg shadow-slate-200/70 sm:p-5">
            <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-orange-300/50 to-transparent" />
            <svg
              viewBox="0 0 640 500"
              role="img"
              aria-labelledby="product-illustration-title"
              className="relative z-10 mx-auto w-full"
            >
              <title id="product-illustration-title">
                Ilustración de las bolsas Metrive de 25 y 40 kilogramos
              </title>
              <defs>
                <linearGradient id="bag-front" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0" stopColor="#fff" />
                  <stop offset="0.62" stopColor="#e9edf3" />
                  <stop offset="1" stopColor="#cbd3df" />
                </linearGradient>
                <linearGradient id="bag-side" x1="0" x2="1">
                  <stop offset="0" stopColor="#8994a5" />
                  <stop offset="1" stopColor="#d2d8e1" />
                </linearGradient>
                <linearGradient id="bag-orange" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#ff8a36" />
                  <stop offset="1" stopColor="#f15a24" />
                </linearGradient>
                <filter id="bag-shadow" x="-30%" y="-20%" width="160%" height="160%">
                  <feDropShadow dx="0" dy="12" floodColor="#334155" floodOpacity=".18" stdDeviation="9" />
                </filter>
              </defs>
              <ellipse cx="325" cy="444" rx="245" ry="27" fill="#000" opacity=".28" />
              <g transform="translate(22 104) rotate(-3 174 190)" filter="url(#bag-shadow)">
                <path d="M38 31 310 43 294 389 54 400 26 75Z" fill="url(#bag-side)" />
                <path d="m38 31 247 14 12 344-243 11L26 75Z" fill="url(#bag-front)" />
                <path d="m38 31 15 3-10 358-14-1L26 75Z" fill="#f97316" />
                <path d="M47 48 277 59 279 102 48 91Z" fill="#fff" opacity=".45" />
                <text x="162" y="115" textAnchor="middle" fill="#f97316" fontSize="11" fontWeight="700" letterSpacing="1.2">ALIMENTOS BALANCEADOS</text>
                <text x="162" y="151" textAnchor="middle" fill="#f97316" fontSize="37" fontWeight="900" letterSpacing="-2">METRIVE</text>
                <text x="162" y="169" textAnchor="middle" fill="#ea6a2a" fontSize="9" fontWeight="700" letterSpacing=".4">ALIMENTAN SUS GANANCIAS</text>
                <path d="m78 190 167 7-5 117-167-8Z" fill="url(#bag-orange)" />
                <path d="M127 245c9-22 25-32 44-28l16 13 22-4 14 15-12 17-17 1-12 18-21-2-9-15-20-4Z" fill="#fff" opacity=".93" />
                <path d="M57 337q103 24 226 3l-5 30q-112 22-213-1Z" fill="url(#bag-orange)" />
                <text x="166" y="354" textAnchor="middle" fill="#fff" fontSize="25" fontWeight="800">25 KG</text>
                <text x="166" y="372" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="700" letterSpacing="1">INDUSTRIA ARGENTINA</text>
              </g>
              <g transform="translate(273 20) rotate(3 165 205)" filter="url(#bag-shadow)">
                <path d="M32 25 305 39 322 406 53 425 20 73Z" fill="url(#bag-side)" />
                <path d="m32 25 249 14 25 363-253 17L20 73Z" fill="url(#bag-front)" />
                <path d="m32 25 16 2-2 379-14 1L20 73Z" fill="#f97316" />
                <path d="M43 44 274 57 278 101 45 87Z" fill="#fff" opacity=".5" />
                <text x="163" y="112" textAnchor="middle" fill="#f97316" fontSize="11" fontWeight="700" letterSpacing="1.2">ALIMENTOS BALANCEADOS</text>
                <text x="163" y="151" textAnchor="middle" fill="#f97316" fontSize="39" fontWeight="900" letterSpacing="-2">METRIVE</text>
                <text x="163" y="170" textAnchor="middle" fill="#ea6a2a" fontSize="9" fontWeight="700" letterSpacing=".4">ALIMENTAN SUS GANANCIAS</text>
                <path d="m69 191 191 10 5 145-190-8Z" fill="url(#bag-orange)" />
                <path d="M117 260c5-23 27-40 48-35l19 11 20-5 17 17-12 21-19 1-12 23-22-3-13-17-25-3Z" fill="#fff" opacity=".94" />
                <path d="M54 359q116 24 237 5l4 28q-118 26-237 1Z" fill="url(#bag-orange)" />
                <text x="174" y="378" textAnchor="middle" fill="#fff" fontSize="27" fontWeight="800">40 KG</text>
                <text x="174" y="397" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="700" letterSpacing="1">INDUSTRIA ARGENTINA</text>
              </g>
            </svg>
            <div className="absolute bottom-7 left-7 z-20 rounded-full border border-slate-200 bg-white/95 px-4 py-2 text-xs font-medium tracking-wide text-slate-700 sm:bottom-9 sm:left-9">
              ALIMENTOS BALANCEADOS METRIVE
            </div>
          </div>
          <div className="glass-card absolute -bottom-5 -right-2 rounded-2xl px-5 py-3 shadow-lg shadow-slate-200/70 sm:-right-5">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Hecho en</p>
            <p className="font-semibold text-slate-900">Argentina <span className="text-orange-500">✦</span></p>
          </div>
        </div>
      </div>
    </section>
  )
}
