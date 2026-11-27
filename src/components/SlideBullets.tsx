import type { CSSProperties, MouseEvent } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpLeft } from 'lucide-react'
import { AccentTone, BulletPoint } from '../types/slides'
import { ACCENT_STYLES, renderBidiText } from '../utils/formatText'

interface SlideBulletsProps {
  bullets: BulletPoint[]
  accent: AccentTone
  compact?: boolean
}

const EASE = [0.22, 1, 0.36, 1] as const

// Variant names match the slide section in App, so bullets play as part of its sequence.
const listVariants = {
  enter: {},
  center: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
}

const itemVariants = {
  enter: { opacity: 0, x: 40, filter: 'blur(6px)' },
  center: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: EASE },
  },
}

const edgeVariants = {
  enter: { scaleY: 0 },
  center: { scaleY: 1, transition: { duration: 0.5, ease: EASE, delay: 0.25 } },
}

function trackPointer(e: MouseEvent<HTMLLIElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
  e.currentTarget.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
}

export function SlideBullets({ bullets, accent, compact = false }: SlideBulletsProps) {
  const styles = ACCENT_STYLES[accent]

  return (
    <motion.ul
      variants={listVariants}
      className={compact ? 'space-y-2' : 'space-y-2.5 sm:space-y-3'}
    >
      {bullets.map((bullet) => (
        <motion.li
          key={bullet.id}
          variants={itemVariants}
          whileHover={{ x: -6, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
          className={`bullet-card relative rounded-xl bg-white/[0.025] hover:bg-white/[0.05] border border-white/[0.08] hover:border-white/[0.16] transition-colors overflow-hidden group ${
            compact ? 'px-4 py-2.5' : 'px-4 py-3 sm:px-5 sm:py-3.5'
          }`}
          style={{ '--accent': styles.hex } as CSSProperties}
          onMouseMove={trackPointer}
        >
          {/* Accent edge grows in, glows on hover */}
          <motion.span
            variants={edgeVariants}
            className={`absolute top-2.5 bottom-2.5 right-0 w-[3px] rounded-l-full origin-top ${styles.dot} opacity-80 group-hover:opacity-100 group-hover:shadow-[0_0_12px_var(--accent)] transition-[opacity,box-shadow]`}
          />

          <div className="pr-2">
            {/* Lead & Highlight Header Row */}
            {(bullet.lead || bullet.highlight) && (
              <div
                className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-1 ${
                  compact ? 'mb-1' : 'mb-1.5'
                }`}
              >
                {bullet.lead && (
                  <h3
                    className={`font-bold text-slate-50 leading-snug ${
                      compact ? 'text-[14.5px] sm:text-[15.5px]' : 'text-[15px] sm:text-[16.5px]'
                    }`}
                  >
                    {renderBidiText(bullet.lead)}
                  </h3>
                )}

                {bullet.highlight && (
                  <span
                    className={`text-[11px] font-medium px-2 py-0.5 rounded-md shrink-0 ${styles.bgSoft} border ${styles.border} ${styles.badge}`}
                  >
                    {renderBidiText(bullet.highlight)}
                  </span>
                )}
              </div>
            )}

            {/* Main Body Text with inline source citation chips */}
            <p
              className={`text-slate-300 ${
                compact
                  ? 'text-[13px] sm:text-[14px] leading-[1.75]'
                  : 'text-[13.5px] sm:text-[14.75px] leading-[1.8]'
              }`}
            >
              <span>{renderBidiText(bullet.text)}</span>
              {bullet.sources.length > 0 && (
                <span className="inline-flex flex-wrap items-center gap-1.5 mr-2 align-middle">
                  {bullet.sources.map((src) => (
                    <a
                      key={src.label + src.url}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-white/[0.035] hover:bg-white/[0.08] border border-white/[0.07] text-[10.5px] leading-none text-slate-400 hover:text-sky-300 transition-colors"
                    >
                      <span>{renderBidiText(src.label)}</span>
                      <ArrowUpLeft className="w-2.5 h-2.5 opacity-75 shrink-0" />
                    </a>
                  ))}
                </span>
              )}
            </p>
          </div>
        </motion.li>
      ))}
    </motion.ul>
  )
}
