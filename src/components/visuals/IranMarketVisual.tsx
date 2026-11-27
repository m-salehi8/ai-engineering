import { motion } from 'framer-motion'
import { User } from 'lucide-react'
import { AnimatedNumber } from '../ui/MotionPrimitives'

// 10 people per group; only `employed` of them light up — 3 of 10 juniors vs 7 of 10 pros.
function PeopleGrid({ employed, color, delay }: { employed: number; color: string; delay: number }) {
  return (
    <div className="grid grid-cols-5 gap-x-0.5 gap-y-1">
      {Array.from({ length: 10 }, (_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0.15, scale: 0.7, color: '#475569' }}
          animate={i < employed ? { opacity: 1, scale: 1, color } : { opacity: 0.25, scale: 0.9, color: '#475569' }}
          transition={{ delay: delay + i * 0.12, type: 'spring', stiffness: 260, damping: 14 }}
        >
          <User className="w-4 h-4" strokeWidth={2.4} />
        </motion.span>
      ))}
    </div>
  )
}

const TOOLS = [
  { name: 'ChatGPT', share: 91, color: 'bg-emerald-400/90' },
  { name: 'DeepSeek (بدون تحریم)', share: 25, color: 'bg-sky-400/90' },
  { name: 'Cursor', share: 15, color: 'bg-indigo-400/90' },
  { name: 'GitHub Copilot', share: 14, color: 'bg-slate-400/80' },
]

export function IranMarketVisual() {
  return (
    <div className="glass-card rounded-2xl p-5 space-y-4 h-full flex flex-col justify-between">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Employment Rate Gap */}
        <div className="space-y-2">
          <div className="flex items-baseline justify-between">
            <h4 className="text-xs font-semibold text-slate-200">نرخ اشتغال (کوئرا ۱۴۰۴)</h4>
            <span className="text-[10px] text-rose-400">۹۵٪ آگهی سنیور</span>
          </div>

          <div className="flex items-end justify-around pt-2 pb-1.5 border-b border-white/[0.06]">
            <div className="flex flex-col items-center gap-1.5">
              <span className="font-code text-xs text-rose-400 font-semibold">
                <AnimatedNumber value={30} suffix="%" />
              </span>
              <PeopleGrid employed={3} color="#FB7185" delay={0.4} />
              <span className="text-[11px] text-slate-400">جونیور</span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <span className="font-code text-xs text-emerald-400 font-semibold">
                <AnimatedNumber value={70} suffix="%" />
              </span>
              <PeopleGrid employed={7} color="#34D399" delay={0.9} />
              <span className="text-[11px] text-slate-400">حرفه‌ای</span>
            </div>
          </div>
        </div>

        {/* AI Tools Market Share */}
        <div className="space-y-2.5">
          <div className="flex items-baseline justify-between">
            <h4 className="text-xs font-semibold text-slate-200">سهم ابزارهای AI</h4>
            <span className="text-[10px] text-emerald-400">
              <span className="font-code">
                <AnimatedNumber value={96} suffix="%" />
              </span>{' '}
              نفوذ
            </span>
          </div>

          <div className="space-y-3 pt-2">
            {TOOLS.map((tool, i) => (
              <div key={tool.name} className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-300">{tool.name}</span>
                  <span className="font-code text-slate-400">
                    <AnimatedNumber value={tool.share} suffix="%" />
                  </span>
                </div>
                <div className="h-1.5 bg-white/[0.04] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${tool.share}%` }}
                    transition={{ duration: 0.65, delay: 0.15 + i * 0.08 }}
                    className={`h-full rounded-full ${tool.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quiet JobVision & Enterprise Gap Strip */}
      <div className="pt-4 border-t border-white/[0.06] space-y-2 text-xs text-slate-400">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span>شکاف اکوسیستم ایران (Iran AI 2026):</span>
          <div className="flex items-center gap-3">
            <span>
              اسنپ‌پی <strong className="text-emerald-400 font-medium">۴۰٪</strong> کد AI
            </span>
            <span>
              بانک‌ها <strong className="text-rose-400 font-medium">≤۲۰٪</strong>
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
          <span>اردیبهشت ۱۴۰۵ (جاب‌ویژن): سقوط ۵۳٪ آگهی‌ها · ۴۳.۵٪ فرانت‌اند زیر ۲۰ م</span>
          <span className="text-amber-300/90">۷۳٪ نگرانی وابستگی (کوئرا)</span>
        </div>
      </div>
    </div>
  )
}
