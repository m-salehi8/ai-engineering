import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAutoCycle } from '../ui/MotionPrimitives'

// Three separate skills drift in from apart and fuse; only then the Product Engineer core appears.
const fuse = (x: number, y: number, delay: number) => ({
  initial: { x, y, opacity: 0 },
  animate: { x: 0, y: 0, opacity: 1 },
  transition: { type: 'spring' as const, stiffness: 60, damping: 14, delay },
})
const ORDER = ['product', 'arch', 'agent'] as const

const PILLARS = {
  product: {
    title: 'Product Sense',
    desc: 'همدلی مستقیم با کاربر، اولویت‌بندی بر اساس اثر تجاری و حذف فاصله میان دیزاین و کد.',
    color: 'text-sky-400',
  },
  arch: {
    title: 'Architectural Guardrails',
    desc: 'طراحی مدل داده تمیز، مرزبندی سرویس‌ها، تست‌های قطعی و جلوگیری از بدهی فنی AI.',
    color: 'text-emerald-400',
  },
  agent: {
    title: 'Agent Orchestration',
    desc: 'هدایت چند ایجنت همزمان برای پیاده‌سازی، تست و مانیتورینگ سریع با کیفیت بالا.',
    color: 'text-indigo-400',
  },
} as const

type PillarKey = keyof typeof PILLARS

export function ProductEngineerVisual() {
  const auto = useAutoCycle(3, 3200)
  const [hover, setActive] = useState<PillarKey | null>(null)
  const active = hover ?? ORDER[auto.index]
  const info = PILLARS[active]

  return (
    <div className="glass-card rounded-2xl p-5 space-y-3.5 h-full flex flex-col justify-between">
      <div className="flex items-baseline justify-between">
        <h4 className="text-sm font-semibold text-slate-100">سه‌گانه مهندس محصول</h4>
        <span className="text-[11px] text-indigo-300">
          <span className="font-code">Linear: $1.25B / 118</span> نفر
        </span>
      </div>

      {/* Breathing Living Venn Diagram */}
      <div className="flex items-center justify-center">
        <svg viewBox="0 0 380 245" className="w-full max-w-sm h-44 overflow-visible" onMouseLeave={() => setActive(null)}>
          <motion.g {...fuse(0, -60, 0.2)}>
          <motion.g
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            onMouseEnter={() => setActive('product')}
            onClick={() => setActive('product')}
            className="cursor-pointer"
          >
            <circle
              cx="190"
              cy="86"
              r="70"
              fill={active === 'product' ? 'rgba(56, 189, 248, 0.16)' : 'rgba(56, 189, 248, 0.04)'}
              stroke="#38BDF8"
              strokeOpacity={active === 'product' ? 0.9 : 0.3}
              strokeWidth={1.5}
            />
            <text x="190" y="56" textAnchor="middle" className="fill-sky-300 text-[11px] font-medium font-ltr">
              Product Sense
            </text>
          </motion.g>
          </motion.g>

          <motion.g {...fuse(70, 40, 0.35)}>
          <motion.g
            animate={{ x: [0, 2.5, 0], y: [0, 2, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            onMouseEnter={() => setActive('arch')}
            onClick={() => setActive('arch')}
            className="cursor-pointer"
          >
            <circle
              cx="246"
              cy="158"
              r="70"
              fill={active === 'arch' ? 'rgba(16, 185, 129, 0.16)' : 'rgba(16, 185, 129, 0.04)'}
              stroke="#10B981"
              strokeOpacity={active === 'arch' ? 0.9 : 0.3}
              strokeWidth={1.5}
            />
            <text x="266" y="176" textAnchor="middle" className="fill-emerald-300 text-[10.5px] font-medium font-ltr">
              Guardrails
            </text>
          </motion.g>
          </motion.g>

          <motion.g {...fuse(-70, 40, 0.5)}>
          <motion.g
            animate={{ x: [0, -2.5, 0], y: [0, 2, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
            onMouseEnter={() => setActive('agent')}
            onClick={() => setActive('agent')}
            className="cursor-pointer"
          >
            <circle
              cx="134"
              cy="158"
              r="70"
              fill={active === 'agent' ? 'rgba(129, 140, 248, 0.16)' : 'rgba(129, 140, 248, 0.04)'}
              stroke="#818CF8"
              strokeOpacity={active === 'agent' ? 0.9 : 0.3}
              strokeWidth={1.5}
            />
            <text x="114" y="176" textAnchor="middle" className="fill-indigo-300 text-[10.5px] font-medium font-ltr">
              Agent Ops
            </text>
          </motion.g>
          </motion.g>

          <motion.g
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 12, delay: 1.5 }}
          >
          {/* Pulsing Core Halo */}
          <motion.circle
            cx="190"
            cy="133"
            r="34"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1"
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <circle cx="190" cy="133" r="32" fill="#080B12" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          <text x="190" y="130" textAnchor="middle" className="fill-slate-100 text-[10px] font-semibold font-ltr">
            Product
          </text>
          <text x="190" y="143" textAnchor="middle" className="fill-sky-400 text-[10px] font-semibold font-ltr">
            Engineer
          </text>
          </motion.g>
        </svg>
      </div>

      {/* Quiet Description */}
      <div className="pt-4 border-t border-white/[0.06] space-y-1 text-xs">
        <div className={`font-ltr font-semibold ${info.color}`}>{info.title}</div>
        <p className="text-slate-400 leading-[1.8]">{info.desc}</p>
      </div>
    </div>
  )
}
