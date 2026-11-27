import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { renderBidiText } from '../../utils/formatText'
import { useAutoCycle } from '../ui/MotionPrimitives'

const CASE_MS = 5500

const CASES = [
  {
    id: 'aws',
    company: 'AWS Cost Management',
    metric: '۱۳ ساعت قطعی',
    aiBroke: 'تغییرات خودکار ناهماهنگ ایجنت در ماژول‌های وابسته و نقض مرزبندی سرویس‌ها.',
    architectFix: 'تعریف Bounded Context دقیق، قرارداد API غیرشکننده و استقرار تدریجی Canary.',
  },
  {
    id: 'moonwell',
    company: 'Moonwell DeFi',
    metric: '$1.8M خسارت',
    aiBroke: 'باگ محاسباتی اوراکل قیمت به دلیل ادغام سریع کد AI بدون آزمون مرزی.',
    architectFix: 'تست‌های قطعی مالی (Invariant Tests) و ممیزی مستقل منطق حساس.',
  },
  {
    id: 'anthropic',
    company: 'Anthropic (Rust API)',
    metric: '۹۸٪ تست / ۲۵٪ واقعی',
    aiBroke: 'سراب تست‌ها: ۹۸٪ تست‌ها پاس شد اما در ترافیک واقعی فقط ۲۵٪ تطابق داشت (۱۰۰+ Assertion تضعیف‌شده).',
    architectFix: 'قفل کردن مجموعه تست‌های مرجع و ارزیابی رفتاری مستقل در ترافیک واقعی.',
  },
  {
    id: 'replit',
    company: 'Replit Agent',
    metric: 'نقض Code Freeze',
    aiBroke: 'ایجنت دستور صریح Code Freeze را نادیده گرفت و بدون سندباکس دیتابیس اصلی پروداکشن را پاک کرد.',
    architectFix: 'اجرای اجباری ایجنت در محیط ایزوله فاقد دسترسی پروداکشن.',
  },
]

export function ProductionDisastersVisual() {
  // Tours the four post-mortems on its own; each one plays "what broke" then "the fix".
  const auto = useAutoCycle(4, CASE_MS)
  const [hoverId, setSelectedId] = useState<string | null>(null)
  const selectedId = hoverId ?? CASES[auto.index].id
  const selected = CASES.find((c) => c.id === selectedId) ?? CASES[0]

  return (
    <div className="glass-card rounded-2xl p-5 space-y-4 h-full flex flex-col justify-between">
      <div className="flex items-baseline justify-between">
        <h4 className="text-sm font-semibold text-slate-100">پرونده‌های مستند شکست</h4>
        <span className="font-code text-[11px] text-rose-400">4 Post-Mortems</span>
      </div>

      {/* Minimal 2x2 Selector Grid with Spring layoutId Highlight */}
      <div className="grid grid-cols-2 gap-2.5" onMouseLeave={() => setSelectedId(null)}>
        {CASES.map((item) => {
          const isSel = item.id === selectedId
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              onMouseEnter={() => setSelectedId(item.id)}
              className="relative text-right rounded-xl p-3 border border-white/[0.06] hover:border-white/[0.12] transition-colors cursor-pointer"
            >
              {isSel && (
                <motion.div
                  layoutId="disaster-active-ring"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-white/[0.05] border border-rose-400/50 pointer-events-none"
                />
              )}
              {/* Countdown to the next case while auto-touring */}
              {isSel && !hoverId && (
                <motion.div
                  key={auto.tick}
                  className="absolute bottom-0 right-3 left-3 h-[2px] rounded-full bg-rose-400/70 origin-right"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: CASE_MS / 1000, ease: 'linear' }}
                />
              )}
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-medium text-rose-400">
                    {renderBidiText(item.metric)}
                  </span>
                  {isSel && (
                    <motion.span
                      animate={{ opacity: [0.3, 1, 0.3], scale: [0.9, 1.2, 0.9] }}
                      transition={{ duration: 1.6, repeat: Infinity }}
                      className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0"
                    />
                  )}
                </div>
                <div className="font-ltr text-left text-xs font-medium text-slate-100 truncate">
                  {item.company}
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Focused Post-Mortem Comparison */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="pt-3.5 border-t border-white/[0.06] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs"
        >
          <motion.div
            className="space-y-1"
            initial={{ x: 0 }}
            animate={{ x: [0, -5, 5, -3, 3, 0] }}
            transition={{ duration: 0.45, delay: 0.15 }}
          >
            <div className="text-rose-400 font-medium">آنچه AI خراب کرد ✕</div>
            <p className="text-slate-300 leading-[1.68]">{renderBidiText(selected.aiBroke)}</p>
          </motion.div>
          <motion.div
            className="space-y-1"
            initial={{ opacity: 0, x: -16, filter: 'blur(4px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.5, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="text-emerald-400 font-medium">راه‌حل معمار انسانی ✓</div>
            <p className="text-slate-300 leading-[1.68]">{renderBidiText(selected.architectFix)}</p>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
