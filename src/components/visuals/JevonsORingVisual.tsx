import { useState } from 'react'
import { motion } from 'framer-motion'
import { FlowingPacket, useAutoCycle } from '../ui/MotionPrimitives'

// Cost-curve height at each checkpoint x (read off COST_PATH), so both dots move in lockstep.
const COST_Y: Record<string, number> = { '2019': 42, '2023': 88, '2025': 148 }

const DEMAND_PATH = 'M 56 146 C 145 138, 240 105, 344 34'
const COST_PATH = 'M 56 42 C 150 56, 235 112, 344 148'

const CHECKPOINTS = [
  {
    id: '2019',
    x: 56,
    y: 146,
    label: '۲۰۱۹: کدنویسی گران',
    detail: 'سهم مهندسان در استخدام غول‌های فناوری ۴۶٪؛ بسیاری از پروژه‌ها غیراقتصادی بودند.',
  },
  {
    id: '2023',
    x: 190,
    y: 112,
    label: '۲۰۲۳: افت هزینه کد',
    detail: 'شروع همه‌گیری ابزارهای AI و کاهش هزینه تولید ماژول‌های استاندارد.',
  },
  {
    id: '2025',
    x: 344,
    y: 34,
    label: '۲۰۲۵+: انفجار تقاضا (Jevons)',
    detail: 'سهم مهندسان به ۵۵٪ رسید؛ پروژه‌های خاک‌خورده اقتصادی شدند و ارزش معماری تصاعدی رشد کرد.',
  },
]

export function JevonsORingVisual() {
  // A time cursor walks 2019 → 2025: as the red cost dot falls, the green demand dot climbs.
  const auto = useAutoCycle(CHECKPOINTS.length, 3000)
  const [hover, setSelected] = useState<string | null>(null)
  const selected = hover ?? CHECKPOINTS[auto.index].id
  const active = CHECKPOINTS.find((c) => c.id === selected) ?? CHECKPOINTS[2]

  return (
    <div className="glass-card rounded-2xl p-5 space-y-3.5 h-full flex flex-col justify-between">
      <div className="flex items-baseline justify-between">
        <div>
          <h4 className="text-sm font-semibold text-slate-100">منحنی پارادوکس جوونز</h4>
          <p className="text-xs text-slate-500 mt-0.5">تقاضای نرم‌افزار در برابر افت هزینه کد</p>
        </div>
        <span className="font-code text-[11px] text-emerald-400">46% → 55% Share</span>
      </div>

      <div dir="ltr">
        <svg viewBox="0 0 400 185" className="w-full h-36 overflow-visible" onMouseLeave={() => setSelected(null)}>
          <defs>
            <linearGradient id="jevonsMinimalFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          <line x1="38" y1="16" x2="38" y2="160" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <line x1="38" y1="160" x2="375" y2="160" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

          <motion.path
            d={`${DEMAND_PATH} L 344 160 L 56 160 Z`}
            fill="url(#jevonsMinimalFill)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />

          <motion.path
            d={COST_PATH}
            fill="none"
            stroke="#F43F5E"
            strokeOpacity="0.6"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9 }}
          />
          <text x="348" y="150" className="fill-rose-400/80 text-[9px]">
            هزینه کد ↓
          </text>

          <motion.path
            d={DEMAND_PATH}
            fill="none"
            stroke="#10B981"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          />
          <text x="310" y="24" className="fill-emerald-300 text-[10px]">
            تقاضا ↑
          </text>

          {/* Living Luminous Packets gliding along Demand & Cost curves */}
          <FlowingPacket path={DEMAND_PATH} color="#10B981" duration={3.0} radius={3.2} />
          <FlowingPacket path={COST_PATH} color="#F43F5E" duration={3.4} delay={1.2} radius={2.6} />

          {/* Time cursor with the two linked readings */}
          <motion.line
            initial={false}
            y1={16}
            y2={160}
            stroke="rgba(255,255,255,0.25)"
            strokeDasharray="2 3"
            animate={{ x1: active.x, x2: active.x }}
            transition={{ type: 'spring', stiffness: 90, damping: 16 }}
          />
          <motion.circle
            r={6}
            fill="#F43F5E"
            stroke="#080B12"
            strokeWidth={2}
            initial={false}
            animate={{ cx: active.x, cy: COST_Y[active.id] }}
            transition={{ type: 'spring', stiffness: 90, damping: 16 }}
            style={{ filter: 'drop-shadow(0 0 6px #F43F5E)' }}
          />
          <motion.circle
            r={7}
            fill="#10B981"
            stroke="#080B12"
            strokeWidth={2}
            initial={false}
            animate={{ cx: active.x, cy: active.y }}
            transition={{ type: 'spring', stiffness: 90, damping: 16 }}
            style={{ filter: 'drop-shadow(0 0 8px #10B981)' }}
          />

          {CHECKPOINTS.map((pt) => {
            const isSel = pt.id === selected
            return (
              <g
                key={pt.id}
                onMouseEnter={() => setSelected(pt.id)}
                onClick={() => setSelected(pt.id)}
                className="cursor-pointer"
              >
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isSel ? 5.5 : 3.5}
                  fill="#10B981"
                  stroke="#080B12"
                  strokeWidth="2"
                />
                <text
                  x={pt.x}
                  y={175}
                  textAnchor="middle"
                  className={`font-code text-[10px] ${isSel ? 'fill-emerald-300' : 'fill-slate-600'}`}
                >
                  {pt.id}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      <div className="pt-3 border-t border-white/[0.06] space-y-1.5 text-xs">
        <div className="text-slate-300 leading-[1.68]">
          <strong className="text-emerald-400 font-medium ml-1">{active.label}:</strong>
          {active.detail}
        </div>
        <div className="text-slate-500 leading-[1.68]">
          <strong className="text-slate-300 font-medium">نظریه O-Ring:</strong> انسان‌ها حقوق می‌گیرند
          تا «حق بیمه O-Ring» سیستم در معماری و امنیت باشند (پیش‌بینی BLS: ۱۰ تا ۱۵٪ رشد تا ۲۰۳۵).
        </div>
      </div>
    </div>
  )
}
