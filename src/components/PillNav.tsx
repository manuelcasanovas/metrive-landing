import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type MouseEvent,
  type ReactNode,
} from 'react'
import './PillNav.css'

export interface PillNavItem {
  label: string
  href?: string
  icon?: ReactNode
  ariaLabel?: string
}

type Theme = 'dark' | 'light'
type Size = 'sm' | 'md' | 'lg'
type Surface = 'glass' | 'solid' | 'none'
type Layout = 'split' | 'joined'
type ItemStyle = 'pill' | 'plain'
type HoverEffect = 'fill' | 'glide' | 'none'
type Indicator = 'dot' | 'pill' | 'none'
type Collapse = 'auto' | 'always' | 'never'
type CustomStyle = CSSProperties & Record<`--pn-${string}`, string | number | undefined>

export interface PillNavProps {
  items?: PillNavItem[]
  logo?: string | ReactNode
  logoAlt?: string
  logoHref?: string
  activeHref?: string
  defaultActiveIndex?: number
  onItemClick?: (
    item: PillNavItem,
    index: number,
    event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
  ) => void
  linkComponent?: ElementType
  theme?: Theme
  layout?: Layout
  itemStyle?: ItemStyle
  hoverEffect?: HoverEffect
  indicator?: Indicator
  surface?: Surface
  size?: Size
  highlightColor?: string
  highlightTextColor?: string
  barColor?: string
  textColor?: string
  bounce?: number
  stretch?: number
  collapse?: Collapse
  onMenuToggle?: (open: boolean) => void
  intro?: boolean
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

const DEFAULT_ITEMS: PillNavItem[] = [
  { label: 'Home', href: '#' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const THEMES: Record<Theme, Record<string, string>> = {
  dark: {
    '--pn-surface': 'rgba(38, 35, 46, 0.66)',
    '--pn-solid': '#26232e',
    '--pn-edge': 'rgba(255, 255, 255, 0.08)',
    '--pn-rim': 'rgba(255, 255, 255, 0.07)',
    '--pn-shadow':
      '0 22px 44px -20px rgba(0, 0, 0, 0.8), 0 6px 16px -8px rgba(0, 0, 0, 0.5)',
    '--pn-text': 'rgba(244, 244, 245, 0.64)',
    '--pn-strong': '#f4f4f5',
    '--pn-pill': 'linear-gradient(180deg, #ffffff 0%, #ebebf0 100%)',
    '--pn-pill-ink': '#121016',
    '--pn-pill-shadow':
      'inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 6px 16px -6px rgba(0, 0, 0, 0.6)',
    '--pn-dot': '#f4f4f5',
    '--pn-ring': 'rgba(244, 244, 245, 0.55)',
    '--pn-row-hover': 'rgba(255, 255, 255, 0.06)',
    '--pn-tile': 'linear-gradient(180deg, #3a3644 0%, #27242f 100%)',
    '--pn-tile-rim':
      'inset 0 0 0 1px rgba(255, 255, 255, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 4px 10px -4px rgba(0, 0, 0, 0.7)',
  },
  light: {
    '--pn-surface': 'rgba(240, 240, 243, 0.8)',
    '--pn-solid': '#f0f0f3',
    '--pn-edge': 'rgba(24, 24, 27, 0.07)',
    '--pn-rim': 'rgba(255, 255, 255, 0.95)',
    '--pn-shadow':
      '0 22px 44px -22px rgba(24, 24, 27, 0.3), 0 6px 16px -10px rgba(24, 24, 27, 0.16)',
    '--pn-text': 'rgba(24, 24, 27, 0.6)',
    '--pn-strong': '#18181b',
    '--pn-pill': 'linear-gradient(180deg, #2c2c31 0%, #18181b 100%)',
    '--pn-pill-ink': '#ffffff',
    '--pn-pill-shadow':
      'inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 6px 14px -6px rgba(24, 24, 27, 0.45)',
    '--pn-dot': '#18181b',
    '--pn-ring': 'rgba(24, 24, 27, 0.45)',
    '--pn-row-hover': 'rgba(24, 24, 27, 0.05)',
    '--pn-tile': 'linear-gradient(180deg, #ffffff 0%, #f6f6f8 100%)',
    '--pn-tile-rim':
      'inset 0 0 0 1px rgba(24, 24, 27, 0.08), inset 0 1px 0 rgba(255, 255, 255, 1), 0 4px 10px -5px rgba(24, 24, 27, 0.25)',
  },
}

const SIZES: Record<Size, Record<string, string>> = {
  sm: {
    '--pn-h': '36px',
    '--pn-pad': '3px',
    '--pn-inner': '30px',
    '--pn-x': '12px',
    '--pn-font': '13px',
    '--pn-gap': '6px',
    '--pn-mark': '18px',
  },
  md: {
    '--pn-h': '44px',
    '--pn-pad': '4px',
    '--pn-inner': '36px',
    '--pn-x': '16px',
    '--pn-font': '14px',
    '--pn-gap': '8px',
    '--pn-mark': '22px',
  },
  lg: {
    '--pn-h': '52px',
    '--pn-pad': '5px',
    '--pn-inner': '42px',
    '--pn-x': '20px',
    '--pn-font': '15px',
    '--pn-gap': '10px',
    '--pn-mark': '26px',
  },
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

const contrastInk = (color: string) => {
  const hex = color.trim().replace('#', '')
  if (!/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex)) return undefined
  const full =
    hex.length === 3
      ? hex
          .split('')
          .map((channel) => channel + channel)
          .join('')
      : hex
  const channel = (index: number) => {
    const value = Number.parseInt(full.slice(index, index + 2), 16) / 255
    return value <= 0.04045
      ? value / 12.92
      : ((value + 0.055) / 1.055) ** 2.4
  }
  const luminance =
    0.2126 * channel(0) + 0.7152 * channel(2) + 0.0722 * channel(4)
  return luminance > 0.36 ? '#121016' : '#ffffff'
}

export function PillNav({
  logo,
  logoAlt = 'Logo',
  logoHref = '#',
  items = DEFAULT_ITEMS,
  activeHref,
  defaultActiveIndex = 0,
  onItemClick,
  linkComponent: LinkComponent = 'a',
  theme = 'dark',
  layout = 'split',
  size = 'md',
  surface = 'glass',
  itemStyle = 'pill',
  hoverEffect = 'fill',
  indicator = 'dot',
  highlightColor,
  highlightTextColor,
  barColor,
  textColor,
  bounce = 0.3,
  stretch = 0.5,
  intro = true,
  collapse = 'auto',
  onMenuToggle,
  ariaLabel = 'Main',
  className = '',
  style,
}: PillNavProps) {
  const panelId = useId()
  const rootRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const measureRef = useRef<HTMLDivElement>(null)
  const measureListRef = useRef<HTMLUListElement>(null)
  const slotRefs = useRef<Array<HTMLLIElement | null>>([])
  const [selected, setSelected] = useState(defaultActiveIndex)
  const [collapsed, setCollapsed] = useState(collapse === 'always')
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState(-1)
  const [glide, setGlide] = useState({ left: 0, width: 0 })

  const controlled = activeHref !== undefined
  const activeIndex = controlled
    ? items.findIndex((item) => item.href === activeHref)
    : selected
  const joined = layout === 'joined'
  const hasLogo = Boolean(logo)
  const fill = hoverEffect === 'fill'
  const useGlide = !fill && (hoverEffect === 'glide' || indicator === 'pill')

  const vars: CustomStyle = {
    ...THEMES[theme],
    ...SIZES[size],
    '--pn-glide-duration': `${Math.round(
      320 + clamp(bounce, 0, 1) * 100 + clamp(stretch, 0, 1) * 80,
    )}ms`,
    ...(surface === 'glass' ? { '--pn-blur': 'blur(20px) saturate(1.6)' } : {}),
    ...(surface === 'solid'
      ? {
          '--pn-surface': THEMES[theme]['--pn-solid'],
          '--pn-blur': 'none',
        }
      : {}),
    ...(surface === 'none'
      ? {
          '--pn-surface': 'transparent',
          '--pn-shadow': 'none',
          '--pn-blur': 'none',
          '--pn-edge': 'transparent',
          '--pn-rim': 'transparent',
        }
      : {}),
    ...(barColor
      ? { '--pn-surface': barColor, '--pn-solid': barColor }
      : {}),
    ...(textColor
      ? {
          '--pn-strong': textColor,
          '--pn-text': `color-mix(in srgb, ${textColor} 64%, transparent)`,
        }
      : {}),
    ...(highlightColor
      ? {
          '--pn-pill': highlightColor,
          '--pn-dot': highlightColor,
          '--pn-pill-shadow':
            'inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 6px 16px -6px rgba(0, 0, 0, 0.45)',
          '--pn-pill-ink':
            highlightTextColor || contrastInk(highlightColor) || THEMES[theme]['--pn-pill-ink'],
        }
      : highlightTextColor
        ? { '--pn-pill-ink': highlightTextColor }
        : {}),
    ...style,
  }

  useLayoutEffect(() => {
    const root = rootRef.current
    const measure = measureRef.current
    if (!root || !measure) return

    const evaluate = () => {
      if (collapse !== 'auto') {
        setCollapsed(collapse === 'always')
        return
      }

      const parent = root.parentElement
      if (!parent) return
      const parentStyle = getComputedStyle(parent)
      const available =
        parent.clientWidth -
        (Number.parseFloat(parentStyle.paddingLeft) || 0) -
        (Number.parseFloat(parentStyle.paddingRight) || 0)
      const listWidth = measureListRef.current?.offsetWidth ?? 0
      const height = Number.parseFloat(getComputedStyle(root).getPropertyValue('--pn-h')) || 44
      const gap = Number.parseFloat(getComputedStyle(root).getPropertyValue('--pn-gap')) || 8
      const pad = Number.parseFloat(getComputedStyle(root).getPropertyValue('--pn-pad')) || 4
      const required =
        listWidth + (hasLogo ? height + gap : 0) + (joined ? pad * 2 : 0)
      setCollapsed(required > available + 0.5)
    }

    evaluate()
    const observer = new ResizeObserver(evaluate)
    if (root.parentElement) observer.observe(root.parentElement)
    observer.observe(measure)
    return () => observer.disconnect()
  }, [collapse, hasLogo, joined, items, size])

  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return

    const measureFill = () => {
      slotRefs.current.forEach((slot) => {
        const item = slot?.querySelector<HTMLElement>('.pill-nav__item')
        const fill = item?.querySelector<HTMLElement>('.pill-nav__fill')
        if (!item || !fill) return
        const diameter = Math.ceil(
          2 * Math.sqrt((item.offsetWidth / 2) ** 2 + (item.offsetHeight / 2) ** 2),
        )
        fill.style.setProperty('--pn-fill', `${diameter}px`)
      })
    }

    measureFill()
    const fillObserver = new ResizeObserver(measureFill)
    slotRefs.current.forEach((slot) => {
      if (slot) fillObserver.observe(slot)
    })

    const index =
      hovered >= 0 && hoverEffect === 'glide'
        ? hovered
        : indicator === 'pill'
          ? activeIndex
          : -1
    const slot = index >= 0 ? slotRefs.current[index] : null
    setGlide(
      slot
        ? { left: slot.offsetLeft, width: slot.offsetWidth }
        : { left: 0, width: 0 },
    )
    return () => fillObserver.disconnect()
  }, [activeIndex, hovered, hoverEffect, indicator, items.length, collapsed])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const observer = new ResizeObserver(() => {
      const index =
        hovered >= 0 && hoverEffect === 'glide'
          ? hovered
          : indicator === 'pill'
            ? activeIndex
            : -1
      const slot = index >= 0 ? slotRefs.current[index] : null
      setGlide(
        slot
          ? { left: slot.offsetLeft, width: slot.offsetWidth }
          : { left: 0, width: 0 },
      )
    })
    observer.observe(track)
    return () => observer.disconnect()
  }, [activeIndex, hovered, hoverEffect, indicator])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && rootRef.current?.contains(event.target)) return
      setOpen(false)
      onMenuToggle?.(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      onMenuToggle?.(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onMenuToggle])

  useEffect(() => {
    if (!collapsed && open) setOpen(false)
  }, [collapsed, open])

  const choose = (
    item: PillNavItem,
    index: number,
    event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
  ) => {
    onItemClick?.(item, index, event)
    if (!controlled) setSelected(index)
  }

  const toggleMenu = () => {
    const next = !open
    setOpen(next)
    onMenuToggle?.(next)
  }

  const renderFace = (item: PillNavItem) => (
    <>
      {item.icon}
      {item.label}
    </>
  )

  const renderLink = (
    item: PillNavItem,
    index: number,
    className: string,
    children: ReactNode,
    tabIndex?: number,
  ) => {
    const props = {
      className,
      'aria-current': index === activeIndex ? ('page' as const) : undefined,
      'aria-label': item.ariaLabel,
      tabIndex,
      onClick: (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
        choose(item, index, event)
        if (collapsed) {
          setOpen(false)
          onMenuToggle?.(false)
        }
      },
    }

    if (!item.href) {
      return (
        <button type="button" {...props}>
          {children}
        </button>
      )
    }
    return (
      <LinkComponent href={item.href} {...props}>
        {children}
      </LinkComponent>
    )
  }

  const logoContent =
    typeof logo === 'string' ? (
      <img src={logo} alt="" draggable={false} />
    ) : (
      logo
    )

  return (
    <nav
      ref={rootRef}
      className={['pill-nav', joined ? 'pill-nav__surface' : '', className]
        .filter(Boolean)
        .join(' ')}
      data-layout={layout}
      data-items={itemStyle}
      data-collapsed={collapsed ? '' : undefined}
      data-open={open ? '' : undefined}
      data-intro={intro ? '' : undefined}
      style={vars}
      aria-label={ariaLabel}
      onPointerLeave={() => setHovered(-1)}
    >
      {logo && (
        <span className={['pill-nav__logo', joined ? '' : 'pill-nav__surface'].join(' ')}>
          <LinkComponent
            href={logoHref}
            className="pill-nav__logo-link"
            aria-label={logoAlt}
          >
            <span className="pill-nav__mark">{logoContent}</span>
          </LinkComponent>
          {!joined && <span className="pill-nav__rim" />}
        </span>
      )}

      {!collapsed && (
        <div className={['pill-nav__bar', joined ? '' : 'pill-nav__surface'].join(' ')}>
          <div className="pill-nav__track" ref={trackRef}>
            <ul className="pill-nav__list">
              {items.map((item, index) => {
                const isLit = hovered === index
                const isOn = fill && indicator === 'pill' && index === activeIndex
                return (
                  <li
                    className="pill-nav__slot"
                    key={`${item.label}-${index}`}
                    ref={(element) => {
                      slotRefs.current[index] = element
                    }}
                    data-lit={isLit ? '' : undefined}
                    data-hover={isLit && fill ? '' : undefined}
                    data-on={isOn ? '' : undefined}
                    onPointerEnter={(event) => {
                      if (event.pointerType !== 'touch') setHovered(index)
                    }}
                  >
                    {renderLink(
                      item,
                      index,
                      'pill-nav__item',
                      <>
                        {fill && <span className="pill-nav__fill" aria-hidden="true" />}
                        <span className="pill-nav__face">{renderFace(item)}</span>
                        {fill && (
                          <span className="pill-nav__face-alt" aria-hidden="true">
                            {renderFace(item)}
                          </span>
                        )}
                      </>,
                    )}
                  </li>
                )
              })}
            </ul>
            {useGlide && (
              <>
                <span
                  className="pill-nav__glide"
                  aria-hidden="true"
                  style={{ left: glide.left, width: glide.width }}
                />
                <div
                  className="pill-nav__ink"
                  aria-hidden="true"
                  style={{
                    clipPath: `inset(0 ${Math.max(0, (trackRef.current?.offsetWidth ?? 0) - glide.left - glide.width)}px 0 ${glide.left}px round 999px)`,
                  }}
                >
                  {items.map((item, index) => (
                    <span className="pill-nav__ink-item" key={`${item.label}-${index}`}>
                      {renderFace(item)}
                    </span>
                  ))}
                </div>
              </>
            )}
            {indicator === 'dot' && (
              <span
                className="pill-nav__dot"
                aria-hidden="true"
                style={{
                  transform: `translateX(${activeIndex >= 0 ? (slotRefs.current[activeIndex]?.offsetLeft ?? 0) + (slotRefs.current[activeIndex]?.offsetWidth ?? 0) / 2 : 0}px)`,
                  opacity: activeIndex >= 0 ? 1 : 0,
                }}
              />
            )}
          </div>
          {!joined && <span className="pill-nav__rim" />}
        </div>
      )}

      {collapsed && (
        <button
          type="button"
          className={[
            'pill-nav__toggle',
            joined ? 'pill-nav__toggle--bare' : 'pill-nav__surface',
          ].join(' ')}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={toggleMenu}
        >
          <span className="pill-nav__burger" aria-hidden="true">
            <span className="pill-nav__line pill-nav__line--top" />
            <span className="pill-nav__line pill-nav__line--bottom" />
          </span>
          {!joined && <span className="pill-nav__rim" />}
        </button>
      )}

      {collapsed && open && (
        <div className="pill-nav__panel pill-nav__surface" id={panelId}>
          <ul className="pill-nav__menu">
            {items.map((item, index) => (
              <li key={`${item.label}-${index}`}>
                {renderLink(item, index, 'pill-nav__row', renderFace(item))}
              </li>
            ))}
          </ul>
          <span className="pill-nav__rim" />
        </div>
      )}

      <div
        ref={measureRef}
        className="pill-nav__measure"
        aria-hidden="true"
        data-items={itemStyle}
      >
        <ul className="pill-nav__list" ref={measureListRef}>
          {items.map((item, index) => (
            <li className="pill-nav__slot" key={`${item.label}-${index}`}>
              <span className="pill-nav__ink-item">
                {renderFace(item)}
              </span>
            </li>
          ))}
        </ul>
      </div>
      {joined && <span className="pill-nav__rim pill-nav__rim--root" />}
    </nav>
  )
}

export default PillNav
