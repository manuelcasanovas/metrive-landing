import { useEffect, useId, useRef, useState, type MouseEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'

interface NavItem {
  id: string
  label: string
}

const NAV_ITEMS: NavItem[] = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'unidades', label: 'Unidades' },
  { id: 'historia', label: 'Historia' },
  { id: 'ubicacion', label: 'Ubicación' },
  { id: 'contacto', label: 'Contacto' },
]

const SECTION_ORDER = ['nosotros', 'unidades', 'historia', 'ubicacion', 'contacto'] as const

// After a nav click the scroll-spy is paused until the smooth scroll finishes.
const HAS_SCROLLEND = typeof window !== 'undefined' && 'onscrollend' in window
const SPY_LOCK_IDLE_MS = 300 // fallback where `scrollend` is unsupported
const SPY_LOCK_SAFETY_MS = 4000

const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500'

function hrefFor(id: string) {
  return id === 'inicio' ? '/' : `/#${id}`
}

export function Navbar() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const isMarcas = pathname.startsWith('/marcas')
  const [activeId, setActiveId] = useState<string>('inicio')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const menuId = useId()
  // While a nav click is smooth-scrolling, the scroll-spy is paused so the
  // indicator glides straight to the target instead of hopping through sections.
  // The lock is released when the smooth scroll ends (`scrollend`, or an idle
  // timer where that event is missing), or as soon as the user scrolls by hand.
  const spyLockedRef = useRef(false)
  const lockTimerRef = useRef<number | undefined>(undefined)

  function releaseSpyLock() {
    spyLockedRef.current = false
    window.clearTimeout(lockTimerRef.current)
  }

  function armLockTimer(ms: number) {
    window.clearTimeout(lockTimerRef.current)
    lockTimerRef.current = window.setTimeout(releaseSpyLock, ms)
  }

  function lockSpy() {
    spyLockedRef.current = true
    // Safety net: release even if the scroll never starts (already at target).
    armLockTimer(SPY_LOCK_SAFETY_MS)
  }

  useEffect(() => {
    const release = () => releaseSpyLock()
    window.addEventListener('scrollend', release)
    window.addEventListener('wheel', release, { passive: true })
    window.addEventListener('touchstart', release, { passive: true })
    window.addEventListener('keydown', release)
    return () => {
      window.removeEventListener('scrollend', release)
      window.removeEventListener('wheel', release)
      window.removeEventListener('touchstart', release)
      window.removeEventListener('keydown', release)
      window.clearTimeout(lockTimerRef.current)
    }
  }, [])

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24)

      if (spyLockedRef.current) {
        if (!HAS_SCROLLEND) armLockTimer(SPY_LOCK_IDLE_MS)
        return
      }
      if (!isHome) return
      if (window.scrollY < 300) {
        setActiveId('inicio')
        return
      }
      const triggerY = window.innerHeight * 0.38
      let current = 'inicio'
      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= triggerY) current = id
      }
      setActiveId(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isHome])

  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function handleNavClick(e: MouseEvent<HTMLAnchorElement>, id: string) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    setOpen(false)
    setActiveId(id)

    if (!isHome) {
      navigate(hrefFor(id))
      return
    }
    lockSpy()
    if (id === 'inicio') {
      window.history.replaceState(null, '', '/')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    window.history.replaceState(null, '', `/#${id}`)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed inset-x-3 top-3 z-50 sm:inset-x-5 sm:top-5 lg:inset-x-auto lg:left-1/2 lg:w-max lg:max-w-[calc(100vw-1.5rem)] lg:-translate-x-1/2">
      <nav
        aria-label="Navegación principal"
        className={`flex w-full items-center gap-2 rounded-full border p-1.5 pl-5 ring-1 lg:w-auto lg:pl-4 ring-inset ring-white/50 backdrop-blur-xl backdrop-saturate-150 transition-[background-color,box-shadow,border-color] duration-300 sm:gap-3 ${
          scrolled
            ? 'border-black/[0.06] bg-white/85 shadow-[0_10px_30px_-12px_rgba(28,25,23,0.25)]'
            : 'border-white/60 bg-white/60 shadow-[0_6px_20px_-12px_rgba(28,25,23,0.15)]'
        }`}
      >
        <Link
          to="/"
          onClick={(e) => handleNavClick(e, 'inicio')}
          aria-label="Metrive, ir al inicio"
          className={`flex h-11 shrink-0 items-center rounded-md pr-1 lg:h-auto ${FOCUS_RING}`}
        >
          <img src="/metrive_logo.png" alt="Metrive" width={470} height={105} className="h-6 w-auto" />
        </Link>

        <span aria-hidden="true" className="hidden h-4 w-px shrink-0 bg-stone-300/70 lg:block" />

        {/* Desktop links */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = isHome && activeId === item.id
            return (
              <li key={item.id}>
                <a
                  href={hrefFor(item.id)}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative block whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${FOCUS_RING} ${
                    isActive ? 'text-metrive-ink' : 'text-carbon-soft hover:text-carbon'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }}
                      className="absolute inset-0 -z-10 rounded-full border border-orange-500/20 bg-orange-500/10"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>

        <Link
          to="/marcas"
          onClick={() => setOpen(false)}
          aria-current={isMarcas ? 'page' : undefined}
          className={`ml-auto inline-flex h-11 shrink-0 items-center gap-1 rounded-full px-5 text-sm lg:ml-0 lg:h-auto lg:px-4 lg:py-2 font-semibold text-white shadow-sm transition-colors ${FOCUS_RING} ${
            isMarcas ? 'bg-carbon' : 'bg-metrive-ink hover:bg-orange-800'
          }`}
        >
          Marcas
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          className={`flex h-11 w-11 items-center justify-center rounded-full text-carbon transition-colors hover:bg-crema lg:hidden ${FOCUS_RING}`}
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="mt-2 rounded-3xl border border-black/10 bg-white/95 p-2 shadow-[0_16px_40px_rgba(28,25,23,0.1)] backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col">
              {NAV_ITEMS.map((item) => {
                const isActive = isHome && activeId === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={hrefFor(item.id)}
                      onClick={(e) => handleNavClick(e, item.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`block rounded-2xl px-4 py-3 text-base font-medium ${FOCUS_RING} ${
                        isActive ? 'bg-orange-500/10 text-metrive-ink' : 'text-carbon hover:bg-crema'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
