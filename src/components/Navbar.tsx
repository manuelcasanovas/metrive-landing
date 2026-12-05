import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

interface NavItem {
  id: string
  label: string
  to: string
  hash?: string
}

const NAV_ITEMS: NavItem[] = [
  { id: 'inicio', label: 'Inicio', to: '/' },
  { id: 'marcas', label: 'Marcas', to: '/#marcas', hash: 'marcas' },
  { id: 'quienes-somos', label: 'Quiénes somos', to: '/#quienes-somos', hash: 'quienes-somos' },
  { id: 'donde-estamos', label: 'Dónde estamos', to: '/#donde-estamos', hash: 'donde-estamos' },
  { id: 'contacto', label: 'Contactanos', to: '/#contacto', hash: 'contacto' },
]

const SECTION_ORDER = ['quienes-somos', 'marcas', 'donde-estamos', 'contacto'] as const

export function Navbar() {
  const navigate = useNavigate()
  const [activeId, setActiveId] = useState<string>('inicio')

  useEffect(() => {
    function syncActiveSection() {
      if (window.scrollY < 300) {
        setActiveId('inicio')
        return
      }

      const triggerY = window.innerHeight * 0.38
      let current = 'inicio'

      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= triggerY) {
          current = id
        }
      }

      setActiveId(current)
    }

    syncActiveSection()
    window.addEventListener('scroll', syncActiveSection, { passive: true })
    return () => window.removeEventListener('scroll', syncActiveSection)
  }, [])

  function handleNavClick(item: NavItem) {
    setActiveId(item.id)
    navigate(item.to)

    if (item.hash) {
      document.getElementById(item.hash)?.scrollIntoView({ behavior: 'smooth' })
      return
    }

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <header className="fixed left-1/2 top-5 z-50 w-max max-w-[calc(100vw-1.5rem)] -translate-x-1/2">
      <nav
        aria-label="Navegación principal"
        className="flex items-center gap-2 overflow-x-auto rounded-full border border-black/10 bg-white/70 py-1.5 pl-3 pr-1.5 backdrop-blur-xl shadow-[0_8px_30px_rgba(24,24,27,0.06)] sm:gap-3 sm:pl-4"
      >
        <Link
          to="/"
          onClick={() => {
            setActiveId('inicio')
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          aria-label="Metrive Inicio"
          className="flex shrink-0 items-center pr-1"
        >
          <img
            src="/productos/Metrive.jpg"
            alt="Metrive"
            className="h-7 w-auto rounded-md object-contain mix-blend-multiply sm:h-8"
          />
        </Link>

        <span aria-hidden="true" className="h-4 w-px shrink-0 bg-stone-300/80" />

        <div className="flex items-center gap-0.5 sm:gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`relative cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-200 sm:px-3.5 sm:py-2 sm:text-sm ${
                  isActive ? 'text-orange-600' : 'text-[#57534E] hover:text-[#18181B]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNav"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full border border-orange-500/20 bg-orange-500/10"
                  />
                )}
                {item.label}
              </button>
            )
          })}
        </div>
      </nav>
    </header>
  )
}
