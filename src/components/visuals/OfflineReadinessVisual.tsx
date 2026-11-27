import { motion } from 'framer-motion'
import { useAutoCycle } from '../ui/MotionPrimitives'

const TIERS = [
  { name: 'سرویس ابری', use: 'بهترین کیفیت؛ حالت عادی', color: '#38BDF8' },
  { name: 'گیت‌وی داخلی', use: 'وقتی دسترسی مستقیم بسته است؛ بدون داده حساس', color: '#818CF8' },
  { name: 'مدل محلی (Ollama)', use: 'قطعی کامل؛ تسک کوچک‌تر، ریویوی بیشتر', color: '#10B981' },
]

const CHECKS = ['mirror پکیج‌ها', 'ایمیج‌های Docker', 'مدل دانلودشده', 'مستندات آفلاین', 'git داخلی', 'تمرین قطعی']

export function OfflineReadinessVisual() {
  // The active tier steps down as connectivity degrades, then recovers.
  const { index } = useAutoCycle(TIERS.length, 2600)
  return (
    <div className="glass-card rounded-2xl p-5 h-full flex flex-col justify-between gap-4">
      <h4 className="text-sm font-semibold text-slate-100">نردبان دسترسی: سه سطح</h4>
      <div className="space-y-2">
        {TIERS.map((tier, i) => (
          <motion.div
            key={tier.name}
            animate={{ opacity: i < index ? 0.35 : 1, x: i === index ? -6 : 0 }}
            className="rounded-xl border px-3 py-2.5"
            style={{
              borderColor: i === index ? tier.color : 'rgba(255,255,255,0.08)',
              backgroundColor: i === index ? `${tier.color}18` : 'transparent',
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold text-slate-100">{tier.name}</span>
              <span className="text-[11px]" style={{ color: tier.color }}>
                {i < index ? 'قطع' : i === index ? 'فعال' : 'آماده'}
              </span>
            </div>
            <p className="text-[11.5px] text-slate-400 mt-0.5">{tier.use}</p>
          </motion.div>
        ))}
      </div>
      <div className="pt-3 border-t border-white/[0.06]">
        <div className="text-xs text-slate-300 mb-2">چک‌لیست آمادگی</div>
        <ul className="grid grid-cols-2 gap-1.5">
          {CHECKS.map((c, i) => (
            <motion.li
              key={c}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.12 }}
              className="text-[11.5px] text-slate-300"
            >
              <span className="text-emerald-400">✓ </span>
              {c}
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  )
}
