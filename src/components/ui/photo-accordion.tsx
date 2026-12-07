import { useId, useState, type ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

// Vertical photo accordion (structure inspired by React Bits Pro "Hero 40"):
// stacked photo strips; the active one grows and reveals its content, the rest
// collapse to slim labelled bars. Hover, focus or click opens a strip.

export interface PhotoAccordionItem {
  id: string
  title: string
  summary: string
  /** Photo for the strip. Without it, a dark panel with `icon` is shown. */
  image?: string
  imageAlt?: string
  icon: LucideIcon
  /** Extra content revealed when the strip is open. */
  children?: ReactNode
}

interface PhotoAccordionProps {
  items: PhotoAccordionItem[]
  defaultIndex?: number
  className?: string
}

export function PhotoAccordion({ items, defaultIndex = 0, className = '' }: PhotoAccordionProps) {
  const [active, setActive] = useState(defaultIndex)
  const baseId = useId()

  return (
    <div className={`flex h-[640px] flex-col gap-2 sm:h-[600px] ${className}`}>
      {items.map((item, i) => {
        const open = i === active
        const Icon = item.icon
        const panelId = `${baseId}-panel-${i}`
        return (
          <div
            key={item.id}
            onMouseEnter={() => setActive(i)}
            className={`group relative min-h-14 overflow-hidden rounded-2xl bg-carbon transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              open ? 'grow-[7]' : 'grow'
            }`}
            style={{ flexBasis: 0 }}
          >
            {/* Media */}
            {item.image ? (
              <img
                src={item.image}
                alt={item.imageAlt ?? ''}
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ${
                  open ? 'scale-100' : 'scale-110'
                }`}
              />
            ) : (
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-stone-800 to-carbon">
                <Icon
                  className={`absolute -bottom-6 right-4 h-48 w-48 text-metrive/15 transition-opacity duration-500 ${
                    open ? 'opacity-100' : 'opacity-0'
                  }`}
                  strokeWidth={1.25}
                />
              </div>
            )}
            {/* Legibility scrim */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 transition-opacity duration-500 ${
                open
                  ? 'bg-gradient-to-t from-carbon/90 via-carbon/35 to-carbon/50'
                  : 'bg-carbon/55 group-hover:bg-carbon/45'
              }`}
            />

            {/* Header: always visible */}
            <h3 className="relative">
              <button
                type="button"
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-expanded={open}
                aria-controls={panelId}
                className="flex w-full items-center gap-3 px-5 py-4 text-left text-white focus-visible:outline-offset-[-4px] sm:px-6"
              >
                <span className="font-mono text-xs tabular-nums text-orange-300">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-lg font-bold tracking-tight sm:text-xl">{item.title}</span>
              </button>
            </h3>

            {/* Revealed content */}
            <div
              id={panelId}
              role="region"
              aria-label={item.title}
              hidden={!open}
              className="absolute inset-x-0 bottom-0 px-5 pb-5 text-white sm:px-6 sm:pb-6"
            >
              <div className="animate-[accordion-in_0.45s_ease-out_both] motion-reduce:animate-none">
                <p className="max-w-md text-sm leading-relaxed text-stone-200 sm:text-base">{item.summary}</p>
                {item.children && <div className="mt-4">{item.children}</div>}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
