import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * 13 kibble pellets that spill from the tilted bag mouth (#metrive-bag-mouth)
 * and land directly inside the dog bowl (#metrive-bowl-mouth) before disappearing.
 */
const KIBBLE_ITEMS = [
  { id: 1, size: 17, offsetStartX: -8, offsetEndX: -24, startRot: 15, endRot: 310, startRatio: 0.04, endRatio: 0.52, color: '#9A5B25', highlight: '#C9823B', variant: 0 },
  { id: 2, size: 14, offsetStartX: 6, offsetEndX: 18, startRot: -20, endRot: 360, startRatio: 0.07, endRatio: 0.56, color: '#B46D2E', highlight: '#DDA15E', variant: 1 },
  { id: 3, size: 19, offsetStartX: -12, offsetEndX: -36, startRot: 40, endRot: -280, startRatio: 0.1, endRatio: 0.6, color: '#7C4619', highlight: '#A86428', variant: 2 },
  { id: 4, size: 15, offsetStartX: 4, offsetEndX: 10, startRot: 0, endRot: 420, startRatio: 0.13, endRatio: 0.64, color: '#C9823B', highlight: '#E6A962', variant: 0 },
  { id: 5, size: 18, offsetStartX: -14, offsetEndX: -42, startRot: -45, endRot: 310, startRatio: 0.16, endRatio: 0.68, color: '#8C501E', highlight: '#B97434', variant: 1 },
  { id: 6, size: 13, offsetStartX: 10, offsetEndX: 34, startRot: 30, endRot: -350, startRatio: 0.19, endRatio: 0.72, color: '#A66227', highlight: '#D48F49', variant: 2 },
  { id: 7, size: 17, offsetStartX: -4, offsetEndX: -14, startRot: 70, endRot: 410, startRatio: 0.22, endRatio: 0.76, color: '#754117', highlight: '#9F5E24', variant: 0 },
  { id: 8, size: 15, offsetStartX: 8, offsetEndX: 26, startRot: -15, endRot: -320, startRatio: 0.25, endRatio: 0.8, color: '#BC7532', highlight: '#E2A35D', variant: 1 },
  { id: 9, size: 18, offsetStartX: -10, offsetEndX: -28, startRot: 25, endRot: 360, startRatio: 0.28, endRatio: 0.84, color: '#8F5320', highlight: '#BD7836', variant: 2 },
  { id: 10, size: 14, offsetStartX: 2, offsetEndX: 4, startRot: -60, endRot: 460, startRatio: 0.31, endRatio: 0.88, color: '#A86429', highlight: '#D6924B', variant: 0 },
  { id: 11, size: 16, offsetStartX: -6, offsetEndX: 38, startRot: 10, endRot: -290, startRatio: 0.34, endRatio: 0.92, color: '#7E481B', highlight: '#AC692C', variant: 1 },
  { id: 12, size: 19, offsetStartX: 12, offsetEndX: -32, startRot: 50, endRot: 390, startRatio: 0.37, endRatio: 0.95, color: '#B26C2D', highlight: '#DF9E58', variant: 2 },
  { id: 13, size: 15, offsetStartX: 0, offsetEndX: 14, startRot: -35, endRot: 340, startRatio: 0.4, endRatio: 0.98, color: '#945722', highlight: '#C27E3B', variant: 0 },
]

function KibbleSvg({ size, color, highlight, variant }) {
  if (variant === 1) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M16 4C23.5 4 28 9.2 28 16.5C28 23.2 22.8 28 15.5 28C8.4 28 4 23 4 15.8C4 9.1 9.2 4 16 4Z"
          fill={color}
          stroke="#4A2508"
          strokeWidth="2"
        />
        <ellipse cx="12.5" cy="11.5" rx="4.2" ry="2.4" transform="rotate(-24 12.5 11.5)" fill={highlight} opacity="0.65" />
      </svg>
    )
  }

  if (variant === 2) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="4" y="6" width="24" height="20" rx="9" fill={color} stroke="#4A2508" strokeWidth="2" />
        <rect x="7.5" y="9" width="11" height="4" rx="2" fill={highlight} opacity="0.6" />
      </svg>
    )
  }

  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16 3.5C20.8 3.5 26.5 6.8 27.5 12.5C28.4 17.6 25.5 26 18 27.8C11.2 29.4 5.2 24.5 4.2 17.5C3.2 10.6 9.5 3.5 16 3.5Z"
        fill={color}
        stroke="#4A2508"
        strokeWidth="2"
      />
      <ellipse cx="13" cy="10.5" rx="4.5" ry="2.3" transform="rotate(-18 13 10.5)" fill={highlight} opacity="0.65" />
    </svg>
  )
}

function KibbleParticle({ item, scrollY, coords }) {
  const { bagX, bagY, bowlX, bowlY, travelScroll } = coords

  const startScroll = item.startRatio * travelScroll
  const endScroll = item.endRatio * travelScroll
  const fadeInScroll = Math.min(startScroll + 24, endScroll - 24)
  const fadeOutScroll = Math.max(fadeInScroll + 10, endScroll - 22)

  // Convert document coordinates to current viewport coordinates (docCoord - scrollY)
  const x = useTransform(
    scrollY,
    [startScroll, endScroll],
    [bagX + item.offsetStartX, bowlX + item.offsetEndX]
  )
  const y = useTransform(
    scrollY,
    [startScroll, endScroll],
    [bagY - startScroll, bowlY - endScroll]
  )
  const rotate = useTransform(scrollY, [startScroll, endScroll], [item.startRot, item.endRot])
  const scale = useTransform(scrollY, [startScroll, fadeInScroll, endScroll], [0.5, 1, 0.75])
  const opacity = useTransform(
    scrollY,
    [0, startScroll, fadeInScroll, fadeOutScroll, endScroll],
    [0, 0, 1, 1, 0]
  )

  return (
    <motion.div
      style={{
        x,
        y,
        rotate,
        scale,
        opacity,
        willChange: 'transform, opacity',
      }}
      className="absolute left-0 top-0 -ml-2 -mt-2 drop-shadow-[0_3px_4px_rgba(74,37,8,0.22)]"
    >
      <KibbleSvg
        size={item.size}
        color={item.color}
        highlight={item.highlight}
        variant={item.variant}
      />
    </motion.div>
  )
}

export function FallingKibbleScroll() {
  const { scrollY } = useScroll()
  const [coords, setCoords] = useState({
    bagX: 680,
    bagY: 180,
    bowlX: 780,
    bowlY: 640,
    travelScroll: 420,
  })

  useEffect(() => {
    function measureAnchors() {
      const bagEl = document.getElementById('metrive-bag-mouth')
      const bowlEl = document.getElementById('metrive-bowl-mouth')
      if (!bagEl || !bowlEl) return

      const bagRect = bagEl.getBoundingClientRect()
      const bowlRect = bowlEl.getBoundingClientRect()

      const bagX = bagRect.left + bagRect.width / 2
      const bagY = bagRect.top + window.scrollY + bagRect.height / 2
      const bowlX = bowlRect.left + bowlRect.width / 2
      const bowlY = bowlRect.top + window.scrollY + bowlRect.height / 2

      const maxPageScroll = Math.max(
        220,
        document.documentElement.scrollHeight - window.innerHeight
      )
      // Finish pouring when the bowl is comfortably visible in the viewport
      const desiredTravel = Math.max(240, bowlY - window.innerHeight * 0.52)
      const travelScroll = Math.min(maxPageScroll, desiredTravel)

      setCoords({ bagX, bagY, bowlX, bowlY, travelScroll })
    }

    measureAnchors()
    window.addEventListener('resize', measureAnchors)
    return () => window.removeEventListener('resize', measureAnchors)
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-20 overflow-hidden"
    >
      {KIBBLE_ITEMS.map((item) => (
        <KibbleParticle key={item.id} item={item} scrollY={scrollY} coords={coords} />
      ))}
    </div>
  )
}
