import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { ProductShowcase3D } from '../components/ProductShowcase3D'
import { BrandCatalog } from '../components/marcas/BrandCatalog'
import { SectionHeading } from '../components/SectionHeading'
import type { PetBrandLine } from '../data/productos'

const SHOWCASE_ID = 'showcase'
const PET_BRANDS: PetBrandLine[] = ['sabrositos', 'criadores', 'sabrofood']

function isPetBrand(v: string | null): v is PetBrandLine {
  return PET_BRANDS.includes(v as PetBrandLine)
}

/** Both mask layers must be opaque for a pixel to show: fades all four edges of the banner. */
const BANNER_MASK =
  'linear-gradient(to right, transparent, black 14%, black 86%, transparent), linear-gradient(to bottom, transparent, black 22%, black 72%, transparent)'

export function MarcasPage() {
  const [searchParams] = useSearchParams()
  const marca = searchParams.get('marca') ?? searchParams.get('linea')
  const initialBrand = isPetBrand(marca) ? marca : undefined

  useEffect(() => {
    document.title = 'Marcas — Metrive'
    return () => {
      document.title = 'Metrive — Alimentos balanceados'
    }
  }, [])

  // Arriving with a pet brand (e.g. from the home marquee): scroll into the 3D showcase,
  // far enough that the product spotlight cards are already revealed.
  // Delayed so it runs after App's ScrollManager resets the page to the top. Mount only.
  useEffect(() => {
    if (!initialBrand) return
    const timeout = window.setTimeout(() => {
      const el = document.getElementById(SHOWCASE_ID)
      if (!el) return
      const sectionTop = el.getBoundingClientRect().top + window.scrollY
      // Mobile has no sticky stage: just bring the carousel under the navbar
      const isDesktop = window.matchMedia('(min-width: 768px)').matches
      const top = isDesktop ? sectionTop + (el.offsetHeight - window.innerHeight) * 0.6 : sectionTop - 72
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' })
    }, 150)
    return () => window.clearTimeout(timeout)
  }, [])

  return (
    <>
      <header className="relative isolate overflow-hidden px-6 pb-10 pt-32 sm:px-10 sm:pt-40">
        {/* Brand banner behind the title: light veil, every edge faded into the page */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center"
          style={{
            backgroundImage: "url('/metrive_banner.png')",
            maskImage: BANNER_MASK,
            WebkitMaskImage: BANNER_MASK,
            maskComposite: 'intersect',
            WebkitMaskComposite: 'source-in',
          }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-hueso/70" />

        <div className="mx-auto max-w-[1200px]">
          <nav aria-label="Migas de pan" className="mb-6">
            <ol className="flex items-center gap-1.5 text-xs font-medium text-carbon-soft">
              <li>
                <Link to="/" className="hover:text-metrive-ink">
                  Inicio
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="text-carbon">
                Marcas
              </li>
            </ol>
          </nav>
          <SectionHeading
            as="h1"
            dot={false}
            eyebrow="Portafolio Metrive"
            title="Nuestras marcas"
            description="Sabrositos, Criadores, Sabrofood y Alimentos Balanceados Metrive: nutrición para mascotas y para la producción, elaborada en Salto con controles de calidad certificados."
          />
        </div>
      </header>

      <ProductShowcase3D id={SHOWCASE_ID} initialBrand={initialBrand} />
      <BrandCatalog />
    </>
  )
}
