import { useState } from 'react'
import { motion } from 'framer-motion'
import { AnimatedNumber } from '../ui/MotionPrimitives'

// Same task, two runs. Widths are task time units; the AI run totals 119 (19% slower).
const RACE_S = 13
const TOTAL = 119
const RUNS = [
  {
    label: 'بدون AI',
    segs: [
      { from: 0, to: 60, name: 'کدنویسی', cls: 'bg-slate-500/80' },
      { from: 60, to: 100, name: 'ریویو', cls: 'bg-slate-400/70' },
    ],
  },
  {
    label: 'با AI',
    segs: [
      { from: 0, to: 15, name: 'تولید', cls: 'bg-emerald-400' },
      { from: 15, to: 80, name: 'دیباگ و پرامپت مجدد', cls: 'bg-rose-400/85' },
      { from: 80, to: 119, name: 'ریویو PR بزرگ', cls: 'bg-rose-300/60' },
    ],
  },
]
const at = (units: number) => 0.04 + (units / TOTAL) * 0.8 // time fraction of the lap

function IllusionRace() {
  return (
    <div className="space-y-7 pt-5" dir="rtl">
      {RUNS.map((run, r) => (
        <div key={run.label} className="flex items-center gap-2 text-[10.5px]">
          <span className="w-12 shrink-0 text-slate-400">{run.label}</span>
          <div className="relative flex-1 h-5 rounded-md bg-white/[0.04]">
            {run.segs.map((s) => (
              <motion.div
                key={s.name}
                className={`absolute inset-y-0 ${s.cls} rounded-[4px] border-l border-[#0B0F19]/60 flex items-center justify-center overflow-hidden text-[9.5px] text-slate-950 font-medium whitespace-nowrap`}
                style={{
                  right: `${(s.from / TOTAL) * 100}%`,
                  width: `${((s.to - s.from) / TOTAL) * 100}%`,
                }}
                animate={{ clipPath: ['inset(0 0 0 100%)', 'inset(0 0 0 100%)', 'inset(0 0 0 0%)', 'inset(0 0 0 0%)', 'inset(0 0 0 100%)'] }}
                transition={{ duration: RACE_S, times: [0, at(s.from), at(s.to), 0.95, 1], repeat: Infinity, ease: 'linear' }}
              >
                {/* Label appears only once its segment is fully drawn, so it is never half-clipped */}
                <motion.span
                  animate={{ opacity: [0, 0, 1, 1, 0] }}
                  transition={{ duration: RACE_S, times: [0, at(s.to), at(s.to) + 0.03, 0.93, 0.95], repeat: Infinity }}
                >
                  {s.name}
                </motion.span>
              </motion.div>
            ))}
            {/* Finish line of the no-AI run */}
            <div
              className="absolute -inset-y-1 w-0 border-l border-dashed border-white/40"
              style={{ right: `${(100 / TOTAL) * 100}%` }}
            />
            {r === 1 && (
              <>
                {/* The moment it *feels* done */}
                <motion.span
                  className="absolute -top-6 translate-x-1/2 text-[9.5px] px-1.5 rounded bg-emerald-400/15 border border-emerald-400/40 text-emerald-300 whitespace-nowrap"
                  style={{ right: `${(15 / TOTAL) * 100}%` }}
                  animate={{ opacity: [0, 0, 1, 1, 0, 0], y: [4, 4, 0, 0, -4, -4] }}
                  transition={{ duration: RACE_S, times: [0, at(15), at(17), at(45), at(50), 1], repeat: Infinity }}
                >
                  «تموم شد!»
                </motion.span>
                {/* Where it actually ends, past the no-AI finish line */}
                <motion.span
                  className="absolute top-full mt-1.5 left-0 text-[9.5px] text-rose-300 whitespace-nowrap"
                  animate={{ opacity: [0, 0, 1, 1, 0] }}
                  transition={{ duration: RACE_S, times: [0, at(TOTAL), at(TOTAL) + 0.02, 0.95, 1], repeat: Infinity }}
                >
                  واقعیت: ۱۹٪ دیرتر
                </motion.span>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export function SpeedIllusionVisual() {
  const [hovered, setHovered] = useState<'perceived' | 'actual' | null>(null)

  return (
    <div className="glass-card rounded-2xl p-5 space-y-4 h-full flex flex-col justify-between">
      <div className="flex items-baseline justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold text-slate-100">کارآزمایی تصادفی METR (۲۰۲۵)</h4>
          <p className="text-xs text-slate-500 mt-0.5">ادراک ذهنی در برابر سرعت واقعی در پروداکشن</p>
        </div>
        <span className="font-code text-xs text-indigo-300">
          Gap: <AnimatedNumber value={39} suffix="%" />
        </span>
      </div>

      {/* Animated Bidirectional Chart with Luminous Pulse Caps */}
      <div className="relative py-3">
        <div className="absolute top-2 bottom-2 left-1/2 -translate-x-1/2 w-px bg-white/[0.14]" />

        <div className="space-y-5 relative z-10" dir="ltr">
          {/* Perceived (+20%) */}
          <div
            onMouseEnter={() => setHovered('perceived')}
            onMouseLeave={() => setHovered(null)}
            className="cursor-pointer group"
          >
            <div className="flex items-center justify-between text-xs mb-1.5" dir="rtl">
              <span className="text-slate-300 group-hover:text-white transition-colors">
                ادراک ذهنی مهندسان
              </span>
              <span className="font-semibold text-emerald-400">
                <span className="font-code">
                  <AnimatedNumber value={20} prefix="+" suffix="%" />
                </span>{' '}
                سریع‌تر
              </span>
            </div>
            <div className="grid grid-cols-2 items-center h-7">
              <div />
              <div className="pl-0.5 flex items-center">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '80%' }}
                  transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="h-6 rounded-r-md bg-gradient-to-r from-emerald-500/75 to-emerald-400 relative overflow-hidden"
                >
                  <motion.div
                    animate={{ x: ['-100%', '220%'] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1 }}
                    className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  />
                </motion.div>
                <motion.span
                  animate={{ scale: [1, 1.45, 1], opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 rounded-full bg-emerald-300 -ml-1 shadow-sm shadow-emerald-400"
                />
              </div>
            </div>
          </div>

          {/* Actual (-19%) */}
          <div
            onMouseEnter={() => setHovered('actual')}
            onMouseLeave={() => setHovered(null)}
            className="cursor-pointer group"
          >
            <div className="flex items-center justify-between text-xs mb-1.5" dir="rtl">
              <span className="text-slate-300 group-hover:text-white transition-colors">
                سرعت واقعی اندازه‌گیری‌شده
              </span>
              <span className="font-semibold text-rose-400">
                <span className="font-code">
                  <AnimatedNumber value={19} prefix="-" suffix="%" />
                </span>{' '}
                کندتر
              </span>
            </div>
            <div className="grid grid-cols-2 items-center h-7">
              <div className="pr-0.5 flex items-center justify-end">
                <motion.span
                  animate={{ scale: [1, 1.45, 1], opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.8 }}
                  className="w-2 h-2 rounded-full bg-rose-300 -mr-1 z-10 shadow-sm shadow-rose-400"
                />
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '76%' }}
                  transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="h-6 rounded-l-md bg-gradient-to-l from-rose-500/75 to-rose-400 relative overflow-hidden"
                >
                  <motion.div
                    animate={{ x: ['220%', '-100%'] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.2 }}
                    className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  />
                </motion.div>
              </div>
              <div />
            </div>
          </div>
        </div>
      </div>

      <IllusionRace />

      {/* Quiet Footer Insight */}
      <div className="pt-3 border-t border-white/[0.06] text-xs text-slate-400 leading-[1.7] min-h-[42px]">
        {hovered === 'perceived' ? (
          <span>
            <strong className="text-emerald-400 font-medium">علت حس سرعت: </strong>
            تولید فوری کد اولیه اصطکاک شروع را کم می‌کند و حس پیشرفت سریع می‌دهد.
          </span>
        ) : hovered === 'actual' ? (
          <span>
            <strong className="text-rose-400 font-medium">علت افت ۱۹٪ واقعی: </strong>
            زمان دیباگ باگ‌های پنهان، پرامپت‌زنی مجدد و تطبیق با معماری کدبیس بزرگ.
          </span>
        ) : (
          <span>
            روی هر میله هاور کنید. پارادوکس شناختی: ۶۶٪ کدهای AI «تقریباً درست» اما در لبه‌ها شکننده‌اند
            و حجم ریویو بالا رفته است.
          </span>
        )}
      </div>
    </div>
  )
}
