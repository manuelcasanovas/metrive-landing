import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { MILESTONES } from '../../data/empresa'
import { SectionHeading } from '../SectionHeading'

export function HistoryTimeline() {
  const listRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 70%', 'end 60%'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 })

  return (
    <section
      id="historia"
      aria-labelledby="historia-title"
      className="scroll-mt-24 px-4 py-16 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-[1100px]">
        <SectionHeading
          id="historia-title"
          eyebrow="Nuestra historia"
          title="Cinco décadas creciendo con el campo."
          description="De un acopio de cereales en Salto a un complejo agroindustrial integrado."
          align="center"
        />

        <div ref={listRef} className="relative mt-10 sm:mt-16 md:mt-20">
          {/* Axis: base track + scroll-driven progress */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[11px] top-0 w-0.5 bg-stone-300/60 sm:left-[15px] md:left-1/2 md:-translate-x-1/2"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute bottom-0 left-[11px] top-0 w-0.5 origin-top bg-metrive sm:left-[15px] md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="relative">
          {MILESTONES.map((m, idx) => {
            const isRight = idx % 2 === 1
            return (
              <li
                key={m.period}
                className="group relative mb-6 pl-8 last:mb-0 sm:mb-12 sm:pl-12 md:mb-16 md:grid md:grid-cols-2 md:gap-16 md:pl-0"
              >
                {/* Dot */}
                <span
                  aria-hidden="true"
                  className="absolute left-[12px] top-7 z-10 sm:left-[16px] h-4 w-4 -translate-x-1/2 rounded-full border-4 border-hueso bg-metrive shadow-[0_0_0_4px_rgba(249,115,22,0.15)] transition-transform duration-300 group-hover:scale-125 md:left-1/2"
                />

                <motion.div
                  initial={{ opacity: 0, x: isRight ? 24 : -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ type: 'spring', stiffness: 110, damping: 18 }}
                  className={isRight ? 'md:col-start-2' : 'md:text-right'}
                >
                  <article className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-[0_10px_28px_rgba(28,25,23,0.05)] transition-colors duration-300 group-hover:border-orange-300/80 sm:p-6 md:p-7">
                    <p className="font-display text-2xl font-black tracking-[-0.03em] text-metrive-ink sm:text-4xl">
                      {m.period}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-carbon">{m.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-carbon-soft">{m.description}</p>
                  </article>
                </motion.div>
              </li>
            )
          })}
          </ol>
        </div>
      </div>
    </section>
  )
}
