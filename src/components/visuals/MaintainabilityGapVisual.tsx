import { useState } from 'react'
import { motion } from 'framer-motion'
import { AnimatedNumber, FlowingPacket, useAutoCycle } from '../ui/MotionPrimitives'

const DATA = [
  { year: '2021', refactor: 25.0, copyPaste: 100 },
  { year: '2022', refactor: 20.5, copyPaste: 112 },
  { year: '2023', refactor: 14.2, copyPaste: 134 },
  { year: '2024', refactor: 8.6, copyPaste: 158 },
  { year: '2025', refactor: 5.1, copyPaste: 172 },
  { year: '2026', refactor: 3.8, copyPaste: 181 },
]

export function MaintainabilityGapVisual() {
  // Auto-scrubs 2021 → 2026 so the room watches the gap open; hover takes over.
  const auto = useAutoCycle(DATA.length, 1300)
  const [hoverIdx, setActiveIdx] = useState<number | null>(null)
  const activeIdx = hoverIdx ?? auto.index

  const width = 420
  const height = 190
  const padX = 28
  const padY = 20
  const stepX = (width - padX * 2) / (DATA.length - 1)

  const refactorY = (val: number) => height - padY - (val / 30) * (height - padY * 2)
  const copyY = (val: number) => height - padY - ((val - 80) / 115) * (height - padY * 2)

  const refactorPath = DATA.map(
    (d, i) => `${i === 0 ? 'M' : 'L'} ${padX + i * stepX} ${refactorY(d.refactor)}`,
  ).join(' ')

  const copyPath = DATA.map(
    (d, i) => `${i === 0 ? 'M' : 'L'} ${padX + i * stepX} ${copyY(d.copyPaste)}`,
  ).join(' ')

  const active = DATA[activeIdx]
  // Lines cross in 2023; keep the bracket between the dots on either side of the crossing.
  const gapDir = Math.sign(refactorY(active.refactor) - copyY(active.copyPaste)) || 0

  return (
    <div className="glass-card rounded-2xl p-5 space-y-4 h-full flex flex-col justify-between">
      <div className="flex items-baseline justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold text-slate-100">
            تحلیل ۶۲۳ میلیون تغییر کد (GitClear)
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">۲۰۲۱ تا ۲۰۲۶</p>
        </div>
        <div className="flex items-center gap-4 text-[11px]">
          <span className="text-rose-400">کپی‌پیست +۸۱٪</span>
          <span className="text-sky-400">ریفکتور -۷۰٪</span>
        </div>
      </div>

      {/* Living SVG Chart with Gliding Packets along both Trend Lines */}
      <div dir="ltr" onMouseLeave={() => setActiveIdx(null)}>
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-38 overflow-visible">
          {[0.25, 0.55, 0.85].map((ratio) => (
            <line
              key={ratio}
              x1={padX}
              x2={width - padX}
              y1={height - padY - ratio * (height - padY * 2)}
              y2={height - padY - ratio * (height - padY * 2)}
              stroke="rgba(255,255,255,0.05)"
            />
          ))}

          <motion.path
            d={copyPath}
            fill="none"
            stroke="#F43F5E"
            strokeWidth={2.2}
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          />

          <motion.path
            d={refactorPath}
            fill="none"
            stroke="#38BDF8"
            strokeWidth={2.2}
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Continuous Luminous Signal Packets riding the curves */}
          <FlowingPacket path={copyPath} color="#F43F5E" duration={3.2} radius={3.2} />
          <FlowingPacket path={refactorPath} color="#38BDF8" duration={3.2} delay={1.4} radius={3.2} />

          {/* The gap itself: a bracket between the two lines that stretches year by year */}
          <motion.line
            initial={false}
            animate={{
              x1: padX + activeIdx * stepX,
              x2: padX + activeIdx * stepX,
              y1: copyY(active.copyPaste) + 7 * gapDir,
              y2: refactorY(active.refactor) - 7 * gapDir,
            }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            stroke="#FBBF24"
            strokeWidth={6}
            strokeLinecap="round"
            opacity={0.55}
          />
          <motion.text
            initial={false}
            animate={{
              attrX: padX + activeIdx * stepX + (activeIdx > 3 ? -10 : 10),
              attrY: (copyY(active.copyPaste) + refactorY(active.refactor)) / 2 + 4,
            }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            textAnchor={activeIdx > 3 ? 'end' : 'start'}
            className="fill-amber-300 text-[11px] font-semibold"
          >
            شکاف
          </motion.text>

          {DATA.map((d, i) => {
            const x = padX + i * stepX
            const isSel = i === activeIdx
            return (
              <g key={d.year} onMouseEnter={() => setActiveIdx(i)} className="cursor-pointer">
                <line
                  x1={x}
                  x2={x}
                  y1={padY}
                  y2={height - padY}
                  stroke={isSel ? 'rgba(255,255,255,0.14)' : 'transparent'}
                />
                <circle
                  cx={x}
                  cy={copyY(d.copyPaste)}
                  r={isSel ? 5 : 3}
                  fill="#F43F5E"
                  stroke="#080B12"
                  strokeWidth={2}
                />
                <circle
                  cx={x}
                  cy={refactorY(d.refactor)}
                  r={isSel ? 5 : 3}
                  fill="#38BDF8"
                  stroke="#080B12"
                  strokeWidth={2}
                />
                <text
                  x={x}
                  y={height - 2}
                  textAnchor="middle"
                  className={`font-code text-[10px] ${isSel ? 'fill-slate-200' : 'fill-slate-600'}`}
                >
                  {d.year}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      {/* Compact Metric Strip */}
      <div className="pt-4 border-t border-white/[0.06] grid grid-cols-3 gap-4 text-xs">
        <div>
          <div className="text-slate-500 text-[11px]">سال {active.year}</div>
          <div className="font-code text-slate-200 mt-0.5">
            <AnimatedNumber key={'r' + activeIdx} className="text-sky-400" value={active.refactor} decimals={1} suffix="%" duration={0.6} /> /{' '}
            <AnimatedNumber key={'c' + activeIdx} className="text-rose-400" value={active.copyPaste} duration={0.6} />
          </div>
        </div>
        <div>
          <div className="text-slate-500 text-[11px]">Empty try/catch</div>
          <div className="font-code text-rose-400 font-semibold mt-0.5">+47%</div>
        </div>
        <div>
          <div className="text-slate-500 text-[11px]">پایداری DORA</div>
          <div className="font-code text-amber-300 font-semibold mt-0.5">-7.2%</div>
        </div>
      </div>
    </div>
  )
}
