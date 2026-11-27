import { useState } from 'react'
import { motion } from 'framer-motion'
import { AnimatedNumber, useAutoCycle } from '../ui/MotionPrimitives'

// 20.8 : 1 shown as seats: twenty fill up as seniors, the last one is the lone junior seat.
function RatioSeats() {
  return (
    <div className="flex gap-[3px] h-2.5" dir="rtl">
      {Array.from({ length: 21 }, (_, i) => {
        const junior = i === 20
        return (
          <motion.span
            key={i}
            className={`flex-1 rounded-[2px] ${junior ? 'bg-rose-400' : 'bg-indigo-400'}`}
            animate={{ opacity: [0.08, 0.08, 1, 1, 0.08], scaleY: [0.4, 0.4, 1, 1, 0.4] }}
            transition={{
              duration: 6,
              times: [0, 0.05 + i * 0.03, 0.1 + i * 0.03, 0.92, 1],
              repeat: Infinity,
              ease: 'easeOut',
            }}
          />
        )
      })}
    </div>
  )
}

const SEGMENTS = [
  {
    id: 'entry',
    label: 'سهم آگهی‌های انتری‌لول (Indeed 2026)',
    num: 4.5,
    decimals: 1,
    prefix: '',
    suffix: '%',
    barPct: 12,
    tone: 'bg-rose-400',
    text: 'text-rose-400',
    detail: 'پایین‌ترین سهم آگهی‌های سطح ورودی در کل صنایع؛ پژوهش استنفورد افت ۱۳ تا ۲۰ درصدی استخدام سنین ۲۲ تا ۲۵ سال را ثبت کرده است.',
  },
  {
    id: 'frontend',
    label: 'تغییر آگهی‌های فرانت‌اند و موبایل صرف',
    num: 50,
    decimals: 0,
    prefix: '-',
    suffix: '%',
    barPct: 38,
    tone: 'bg-rose-400/80',
    text: 'text-rose-400',
    detail: 'نصف شدن آگهی‌های تک‌بعدی در یک سال به دلیل خودکارسازی UIهای استاندارد.',
  },
  {
    id: 'ratio',
    label: 'نسبت سنیور به جونیور در شرکت‌های AI',
    num: 20.8,
    decimals: 1,
    prefix: '',
    suffix: ' : 1',
    barPct: 90,
    tone: 'bg-indigo-400',
    text: 'text-indigo-300',
    detail: 'در بررسی ۱۱۵ هزار آگهی Landed.jobs، به ازای هر ۱ جونیور بیش از ۲۰ سنیور جذب می‌شود.',
  },
  {
    id: 'systems',
    label: 'تقاضا برای Systems & Forward-Deployed',
    num: 177,
    decimals: 0,
    prefix: '$',
    suffix: 'K Base',
    barPct: 96,
    tone: 'bg-emerald-400',
    text: 'text-emerald-400',
    detail: 'رشد ۸۰۰ درصدی تقاضا برای مهندسان استقرار (FDE) و متخصصان اتصال مدل‌ها به زیرساخت واقعی با میانه حقوق ۱۷۷ هزار دلار.',
  },
] as const

export function JuniorSqueezeVisual() {
  const auto = useAutoCycle(SEGMENTS.length, 3500)
  const [hoverId, setHoveredId] = useState<string | null>(null)
  const hoveredId = hoverId ?? SEGMENTS[auto.index].id
  const active = SEGMENTS.find((s) => s.id === hoveredId) ?? SEGMENTS[2]

  return (
    <div className="glass-card rounded-2xl p-5 space-y-4 h-full flex flex-col justify-between">
      <div className="flex items-baseline justify-between">
        <h4 className="text-sm font-semibold text-slate-100">شکاف تقاضای بازار کار جهانی</h4>
        <span className="font-code text-[11px] text-rose-400">115K Postings</span>
      </div>

      <div className="space-y-4" onMouseLeave={() => setHoveredId(null)}>
        {SEGMENTS.map((seg, idx) => (
          <div
            key={seg.id}
            onMouseEnter={() => setHoveredId(seg.id)}
            className={`space-y-1.5 cursor-pointer group transition-opacity duration-500 ${
              hoveredId === seg.id ? 'opacity-100' : 'opacity-55'
            }`}
          >
            <div className="flex items-center justify-between text-xs">
              <span
                className={`transition-colors ${
                  hoveredId === seg.id ? 'text-slate-100 font-medium' : 'text-slate-400'
                }`}
              >
                {seg.label}
              </span>
              <span className={`font-code font-semibold ${seg.text}`}>
                <AnimatedNumber
                  value={seg.num}
                  decimals={seg.decimals}
                  prefix={seg.prefix}
                  suffix={seg.suffix}
                />
              </span>
            </div>
            {seg.id === 'ratio' ? <RatioSeats /> : (
            <div className="h-2 w-full bg-white/[0.04] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${seg.barPct}%` }}
                transition={{ duration: 0.7, delay: 0.1 + idx * 0.09, ease: [0.22, 1, 0.36, 1] }}
                className={`h-full rounded-full relative overflow-hidden ${seg.tone}`}
              >
                <motion.div
                  animate={{ x: ['-100%', '220%'] }}
                  transition={{
                    duration: 2.6,
                    repeat: Infinity,
                    delay: idx * 0.4,
                    repeatDelay: 1.5,
                    ease: 'easeInOut',
                  }}
                  className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />
              </motion.div>
            </div>
            )}
          </div>
        ))}
      </div>

      <motion.div
        key={active.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="pt-4 border-t border-white/[0.06] text-xs text-slate-400 leading-[1.8] min-h-[42px]"
      >
        {active.detail}
      </motion.div>
    </div>
  )
}
