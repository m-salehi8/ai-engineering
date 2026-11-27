import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { PRESENTATION_META, SLIDES } from '../data/slidesData'
import { ACCENT_STYLES, toPersianDigits } from '../utils/formatText'

interface SlideOverviewModalProps {
  isOpen: boolean
  onClose: () => void
  currentIndex: number
  onSelectSlide: (index: number) => void
}

export function SlideOverviewModal({
  isOpen,
  onClose,
  currentIndex,
  onSelectSlide,
}: SlideOverviewModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#05070C]/85 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8"
        >
          <motion.div
            initial={{ scale: 0.97, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.97, opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[82vh] rounded-2xl border border-white/[0.09] bg-[#0B0F19] shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
              <h2 className="text-sm font-semibold text-slate-200">
                فهرست {SLIDES.length.toLocaleString('fa-IR')} اسلاید در ۶ پرده
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/[0.05] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              {PRESENTATION_META.acts.map((act) => {
                const actSlides = SLIDES.filter((s) => s.actNumber === act.number)
                return (
                  <div key={act.number} className="space-y-2.5">
                    <div className="text-xs text-slate-500 font-medium">
                      پرده {toPersianDigits(act.number)} — {act.title}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {actSlides.map((slide) => {
                        const idx = slide.id - 1
                        const isActive = idx === currentIndex
                        const style = ACCENT_STYLES[slide.accent]
                        return (
                          <button
                            key={slide.id}
                            type="button"
                            onClick={() => {
                              onSelectSlide(idx)
                              onClose()
                            }}
                            className={`text-right p-3.5 rounded-xl border transition-colors cursor-pointer ${
                              isActive
                                ? 'border-white/25 bg-white/[0.06]'
                                : 'border-white/[0.06] bg-white/[0.015] hover:bg-white/[0.04] hover:border-white/[0.12]'
                            }`}
                          >
                            <div className="flex items-center gap-2 mb-1.5">
                              <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                              <span className="text-[11px] text-slate-500">
                                اسلاید {toPersianDigits(slide.id)}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm font-medium text-slate-200 line-clamp-2 leading-snug">
                              {slide.title}
                            </p>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
