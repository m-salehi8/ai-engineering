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

            <blockquote className="text-sm sm:text-base text-emerald-300/90 font-medium leading-relaxed border-r-2 border-emerald-400/60 pr-4 text-right">
              «سرعت بدون قضاوت، تنها بدهی فنی است؛ اما قضاوتِ مسلح به هوش مصنوعی، خلق ارزش است.»
            </blockquote>

            <p className="text-slate-400 text-base leading-relaxed">
              اولین <span className="font-code text-slate-200">MCP</span> یا{' '}
              <span className="font-code text-slate-200">Agent Skill</span> که از همین هفته
              می‌توانیم در ریپازیتوری تیم استانداردسازی کنیم چیست؟
            </p>

            <div className="pt-4 border-t border-white/[0.07] grid grid-cols-1 sm:grid-cols-3 gap-6 text-right text-xs text-slate-400">
              <div>
                <div className="text-slate-200 font-medium mb-1">Spec-Driven</div>
                کدام سرویس بیشترین نیاز به مشخصه‌نویسی دارد؟
              </div>
              <div>
                <div className="text-slate-200 font-medium mb-1">Guardrails</div>
                کدام گیت امنیتی در CI ما خالی است؟
              </div>
              <div>
                <div className="text-slate-200 font-medium mb-1">Product Engineer</div>
                چطور مالکیت خروجی را در اسپرینت پیاده کنیم؟
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
