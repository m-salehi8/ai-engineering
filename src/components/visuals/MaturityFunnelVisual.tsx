import { useState } from 'react'
import { motion } from 'framer-motion'

// Stages come from different surveys and samples, so this is a conceptual funnel, not one cohort.
const STAGES = [
  { pct: '~۹۰٪', width: 400, color: '#38BDF8', label: 'استفاده در حداقل یک بخش', tip: 'McKinsey 2026 (n=1,719): تقریباً ۹۰٪ در حداقل یک کارکرد از AI استفاده می‌کنند.' },
  { pct: '۵۶٪', width: 330, color: '#60A5FA', label: 'استفاده در ۳ بخش یا بیشتر', tip: 'McKinsey 2026: ۵۶٪ در سه کارکرد یا بیشتر (۲۰۲۵: ۵۱٪).' },
  { pct: '۴۴٪', width: 260, color: '#818CF8', label: 'مقیاس‌دهی سازمانی', tip: 'McKinsey 2026: مقیاس‌دهی سراسری از ۳۸٪ به ۴۴٪ رسید.' },
  { pct: '۲۵٪', width: 190, color: '#A78BFA', label: 'تحول عمیق کسب‌وکار', tip: 'Deloitte 2026 (n=3,500): فقط ۲۵٪ عمیقاً متحول می‌شوند. MIT IDE: تنها ۱۱٪ S&P 500 تا پایان ۲۰۲۵ ادغام عمیق داشتند.' },
  { pct: '۶٪', width: 120, color: '#10B981', label: 'ارزش مالی معنادار', tip: 'McKinsey 2026: فقط ۶٪ سهم EBIT برابر ۵٪ یا بیشتر را به AI نسبت می‌دهند.' },
]

export function MaturityFunnelVisual() {
  const [active, setActive] = useState(4)
  return (
    <div className="glass-card rounded-2xl p-5 space-y-3 h-full flex flex-col justify-between">
      <div className="flex items-baseline justify-between">
        <h4 className="text-sm font-semibold text-slate-100">قیف بلوغ شرکت‌ها در پایان ۲۰۲۶</h4>
        <span className="font-code text-[11px] text-indigo-300">Adoption → EBIT</span>
      </div>

      <svg viewBox="0 0 420 230" className="w-full" role="group" aria-label="قیف بلوغ">
        {STAGES.map((s, i) => (
          <g
            key={s.label}
            tabIndex={0}
            role="button"
            aria-label={`${s.label}: ${s.pct}`}
            className="cursor-pointer outline-none"
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            <title>{s.tip}</title>
            <motion.rect
              y={4 + i * 45}
              height={38}
              rx={9}
              fill={s.color}
              fillOpacity={active === i ? 0.32 : 0.12}
              stroke={s.color}
              strokeOpacity={active === i ? 0.95 : 0.35}
              initial={{ width: 0, x: 210 }}
              animate={{ width: s.width, x: 210 - s.width / 2 }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
            />
            <text x="210" y={20 + i * 45} textAnchor="middle" className="fill-slate-100 text-[13px] font-semibold">
              {s.pct}
            </text>
            <text x="210" y={35 + i * 45} textAnchor="middle" className="fill-slate-300 text-[10px]">
              {s.label}
            </text>
          </g>
        ))}
      </svg>

      <div aria-live="polite" className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 text-xs leading-6 text-slate-300 min-h-[4.5rem]">
        {STAGES[active].tip}
      </div>
      <p className="text-[10px] text-slate-500">قیف مفهومی است؛ مراحل از نظرسنجی‌ها و نمونه‌های متفاوت آمده‌اند.</p>
    </div>
  )
}
