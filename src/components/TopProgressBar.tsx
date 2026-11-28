import { motion } from 'framer-motion'
import { SlideData } from '../types/slides'
import { ACCENT_STYLES, toPersianDigits } from '../utils/formatText'

interface TopProgressBarProps {
  slide: SlideData
  currentIndex: number
  totalSlides: number
}

export function TopProgressBar({ slide, currentIndex, totalSlides }: TopProgressBarProps) {
  const progressPercent = ((currentIndex + 1) / totalSlides) * 100
  const styles = ACCENT_STYLES[slide.accent]

  return (
    <header className="relative z-20 shrink-0">
      {/* Hairline progress bar */}
      <div className="h-[2px] w-full bg-white/[0.05] overflow-hidden">
        <motion.div
          className="h-full"
          style={{ backgroundColor: styles.hex, boxShadow: `0 0 12px ${styles.hex}, 0 0 4px ${styles.hex}` }}
          initial={false}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      {/* Quiet minimal metadata bar */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-2.5 pb-1 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className={`w-2 h-2 rounded-full shrink-0 ${styles.dot}`} />
          <span className="text-sm text-slate-300 truncate">پردهٔ {toPersianDigits(slide.actNumber)} / {slide.actTitle}</span>
        </div>

        <span className="text-sm text-slate-500 tabular-nums shrink-0">
          <span className="header-time">حدود {toPersianDigits(slide.durationMinutes)} دقیقه</span> <span className="text-slate-200 font-medium">{toPersianDigits(currentIndex + 1)}</span>
          <span className="mx-1">/</span>
          <span>{toPersianDigits(totalSlides)}</span>
        </span>
      </div>
    </header>
  )
}
