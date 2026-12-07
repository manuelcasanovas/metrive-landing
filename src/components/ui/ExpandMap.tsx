// Basado en "Expand Map" de jatin-yadav05 en 21st.dev:
// https://21st.dev/@jatin-yadav05/components/expand-map
// Versión siempre desplegada con mapa real (Leaflet + OpenStreetMap), arrastrable y con zoom.
import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

export interface MapPlace {
  id: string
  label: string
  title: string
  coords: { lat: number; lng: number }
}

interface ExpandMapProps {
  places: MapPlace[]
  activeId: string
  onSelect: (id: string) => void
  className?: string
}

const ACTIVE_ZOOM = 16

function pinIcon(label: string, active: boolean) {
  const size = active ? 46 : 36
  const fill = active ? '#F97316' : '#FFFFFF'
  const stroke = active ? '#C2410C' : '#F97316'
  const text = active ? '#FFFFFF' : '#C2410C'
  return L.divIcon({
    className: '',
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    tooltipAnchor: [0, -size],
    html: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" style="filter:drop-shadow(0 4px 8px rgba(194,65,12,.35));transition:all .2s">
      <path d="M12 1.5C7.86 1.5 4.5 4.86 4.5 9c0 5.6 7.5 13.5 7.5 13.5S19.5 14.6 19.5 9c0-4.14-3.36-7.5-7.5-7.5z" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
      <text x="12" y="11.6" text-anchor="middle" font-family="Inter,sans-serif" font-size="6.5" font-weight="700" fill="${text}">${label}</text>
    </svg>`,
  })
}

function formatCoords({ lat, lng }: { lat: number; lng: number }) {
  return `${Math.abs(lat).toFixed(4)}° ${lat < 0 ? 'S' : 'N'}, ${Math.abs(lng).toFixed(4)}° ${lng < 0 ? 'O' : 'E'}`
}

export function ExpandMap({ places, activeId, onSelect, className = '' }: ExpandMapProps) {
  const reduceMotion = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const markersRef = useRef<Map<string, L.Marker>>(new Map())
  const onSelectRef = useRef(onSelect)
  onSelectRef.current = onSelect

  // Crear el mapa una sola vez.
  useEffect(() => {
    if (!containerRef.current) return
    const map = L.map(containerRef.current, {
      scrollWheelZoom: false, // no secuestrar el scroll de la página
      zoomControl: true,
      attributionControl: true,
    })
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map)

    const bounds = L.latLngBounds(places.map((p) => [p.coords.lat, p.coords.lng]))
    map.fitBounds(bounds, { padding: [60, 60] })

    places.forEach((p) => {
      const marker = L.marker([p.coords.lat, p.coords.lng], {
        icon: pinIcon(p.label, false),
        title: p.title,
        keyboard: true,
      })
        .bindTooltip(p.title, { direction: 'top' })
        .on('click', () => onSelectRef.current(p.id))
        .addTo(map)
      markersRef.current.set(p.id, marker)
    })

    // Habilitar zoom con rueda solo después de interactuar con el mapa.
    map.on('focus click', () => map.scrollWheelZoom.enable())
    map.on('blur mouseout', () => map.scrollWheelZoom.disable())

    const ro = new ResizeObserver(() => map.invalidateSize())
    ro.observe(containerRef.current)

    mapRef.current = map
    const markers = markersRef.current
    return () => {
      ro.disconnect()
      map.remove()
      mapRef.current = null
      markers.clear()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Resaltar el pin activo y volar hacia él.
  const firstRun = useRef(true)
  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    places.forEach((p) => {
      const marker = markersRef.current.get(p.id)
      if (!marker) return
      const isActive = p.id === activeId
      marker.setIcon(pinIcon(p.label, isActive))
      marker.setZIndexOffset(isActive ? 1000 : 0)
    })
    if (firstRun.current) {
      firstRun.current = false
      return
    }
    const active = places.find((p) => p.id === activeId)
    if (!active) return
    const target: L.LatLngExpression = [active.coords.lat, active.coords.lng]
    if (reduceMotion) map.setView(target, ACTIVE_ZOOM)
    else map.flyTo(target, ACTIVE_ZOOM, { duration: 1.1 })
  }, [activeId, places, reduceMotion])

  const active = places.find((p) => p.id === activeId) ?? places[0]

  return (
    <motion.div
      className={`relative isolate h-[380px] overflow-hidden rounded-[24px] border border-stone-200/90 bg-crema shadow-[0_12px_32px_rgba(28,25,23,0.06)] sm:h-[460px] lg:h-[540px] ${className}`}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 24 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ type: 'spring', stiffness: 260, damping: 30 }}
    >
      <div
        ref={containerRef}
        className="absolute inset-0 z-0"
        role="region"
        aria-label="Mapa interactivo con las plantas de Metrive en Salto"
      />

      {/* Ficha flotante de la planta activa */}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 z-[500] sm:inset-x-auto sm:left-4 sm:bottom-4 sm:max-w-[340px]">
        <div className="rounded-2xl border border-stone-200/90 bg-white/95 px-4 py-3 shadow-[0_8px_24px_rgba(28,25,23,0.12)] backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-metrive" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-carbon-soft">
              Planta {active.label}
            </span>
          </div>
          <p className="mt-1 font-display text-base font-extrabold tracking-tight text-carbon">
            {active.title}
          </p>
          <p className="font-mono text-xs text-carbon-soft">{formatCoords(active.coords)}</p>
          <motion.div
            key={active.id}
            className="mt-2 h-0.5 origin-left bg-gradient-to-r from-metrive via-metrive/40 to-transparent"
            initial={reduceMotion ? false : { scaleX: 0.2 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      </div>
    </motion.div>
  )
}
