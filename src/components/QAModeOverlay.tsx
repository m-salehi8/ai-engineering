import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'

interface QAModeOverlayProps {
  isOpen: boolean
  onClose: () => void
}

export function QAModeOverlay({ isOpen, onClose }: QAModeOverlayProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#080B12]/96 backdrop-blur-2xl flex flex-col items-center justify-center p-8 text-center"
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute top-6 left-6 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/[0.05] text-xs cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
            <span>بازگشت</span>
          </button>

          <motion.div
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="max-w-xl space-y-6"
          >
            <div className="text-xs text-emerald-400 font-medium">پایان ارائه · بحث فنی تیم</div>

            <h2 className="text-4xl sm:text-5xl font-bold text-slate-50 tracking-tight">
              پرسش و پاسخ
            </h2>

            <p className="text-xl sm:text-2xl text-emerald-200 leading-relaxed">
              کدام تغییر کوچک را حاضریم در پایلوت به دستیار بسپاریم؟
            </p>
            <p className="text-slate-300 text-base leading-loose">
              مسئول سرویس و بازبین چه کسانی هستند؟ چه نتیجه‌ای بعد از دو هفته ما را قانع می‌کند که این روش را ادامه دهیم؟
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
