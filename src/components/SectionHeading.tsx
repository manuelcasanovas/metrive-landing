import type { ReactNode } from 'react'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  id?: string
  align?: 'left' | 'center'
  as?: 'h1' | 'h2'
  /** `dark` for headings placed on dark/photo backgrounds */
  tone?: 'light' | 'dark'
  /** Show the small orange dot before the eyebrow */
  dot?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  align = 'left',
  as: Tag = 'h2',
  tone = 'light',
  dot = true,
}: SectionHeadingProps) {
  const centered = align === 'center'
  const dark = tone === 'dark'
  return (
    <div className={centered ? 'mx-auto max-w-[720px] text-center' : 'max-w-[720px]'}>
      {eyebrow && (
        <span className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${dark ? 'text-orange-300' : 'text-metrive-ink'}`}>
          {dot && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-metrive" />}
          {eyebrow}
        </span>
      )}
      <Tag
        id={id}
        className={`${eyebrow ? 'mt-3' : ''} text-balance font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl ${
          dark ? 'text-white' : 'text-carbon'
        }`}
      >
        {title}
      </Tag>
      {description && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? 'text-stone-200' : 'text-carbon-soft'}`}>
          {description}
        </p>
      )}
    </div>
  )
}
