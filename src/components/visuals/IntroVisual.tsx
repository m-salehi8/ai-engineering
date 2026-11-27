import { motion } from 'framer-motion'
import { PRESENTATION_META } from '../../data/slidesData'
import { useAutoCycle } from '../ui/MotionPrimitives'
import { renderBidiText } from '../../utils/formatText'

export function IntroVisual() {
  const { index } = useAutoCycle(PRESENTATION_META.acts.length, 1600)
  return (
    <div className="glass-card rounded-2xl p-5 h-full flex flex-col justify-between gap-3">
      <h4 className="text-sm font-semibold text-slate-100">نقشه راه ارائه</h4>
      <ol className="space-y-2">
        {PRESENTATION_META.acts.map((act, i) => (
          <motion.li
            key={act.number}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.1 }}
            className={`flex items-center gap-3 rounded-xl border px-3 py-2 transition-colors duration-500 ${
              i === index ? 'border-sky-400/50 bg-sky-400/10' : 'border-white/[0.07] bg-white/[0.02]'
            }`}
          >
            <span className="shrink-0 w-6 h-6 rounded-full border border-white/10 flex items-center justify-center text-xs text-sky-300">
              {act.number.toLocaleString('fa-IR')}
            </span>
            <span className="text-[13px] text-slate-200">{renderBidiText(act.title)}</span>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}
