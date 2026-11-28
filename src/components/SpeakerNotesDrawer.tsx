import { AnimatePresence, motion } from 'framer-motion'
import { Pause, Play, RotateCcw, X } from 'lucide-react'
import { PRESENTATION_META } from '../data/slidesData'
import { SlideData } from '../types/slides'
import { renderBidiText, toPersianDigits } from '../utils/formatText'

interface SpeakerNotesDrawerProps {
  isOpen: boolean
  onClose: () => void
  slide: SlideData
  elapsedSeconds: number
  isTimerRunning: boolean
  onToggleTimer: () => void
  onResetTimer: () => void
}

function formatTimer(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60)
  const secs = totalSeconds % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export function SpeakerNotesDrawer({
  isOpen,
  onClose,
  slide,
  elapsedSeconds,
  isTimerRunning,
  onToggleTimer,
  onResetTimer,
}: SpeakerNotesDrawerProps) {
  const elapsedMinutes = elapsedSeconds / 60
  const timerColor =
    elapsedMinutes > PRESENTATION_META.totalDurationMinutes
      ? 'text-rose-400'
      : elapsedMinutes > PRESENTATION_META.totalDurationMinutes - 5
        ? 'text-amber-300'
        : 'text-slate-200'

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-16 z-40 mx-auto max-w-4xl px-6"
        >
          <div className="rounded-2xl border border-white/[0.1] bg-[#0B0F19]/95 backdrop-blur-2xl shadow-2xl shadow-black/60 overflow-hidden">
            <div className="flex items-center justify-between gap-3 px-5 py-3 border-b border-white/[0.06]">
              <div className="flex items-center gap-3 text-xs">
                <span className="font-semibold text-slate-200">
                  یادداشت سخنران — اسلاید {toPersianDigits(slide.id)}
                </span>
                <span className="text-slate-500">
                  ~{toPersianDigits(slide.durationMinutes)} دقیقه
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <span className={`font-code text-xs font-medium ml-1 ${timerColor}`}>
                  {formatTimer(elapsedSeconds)}
                  <span className="text-slate-600"> / {PRESENTATION_META.totalDurationMinutes}:00</span>
                </span>

                <button
                  type="button"
                  onClick={onToggleTimer}
                  title={isTimerRunning ? 'توقف' : 'شروع'}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/[0.06] transition-colors cursor-pointer"
                >
                  {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>

                <button
                  type="button"
                  onClick={onResetTimer}
                  title="ریست تایمر"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/[0.06] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  title="بستن (S)"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/[0.06] transition-colors cursor-pointer mr-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="px-6 py-5 max-h-52 overflow-y-auto">
              <p className="text-slate-300 text-sm sm:text-[15px] leading-[2]">
                {renderBidiText(slide.speakerNotes)}
              </p>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
