import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, MessageSquare } from 'lucide-react'
import { FlowingPacket, useAutoCycle } from '../ui/MotionPrimitives'

const NODE_BOXES = [
  { x: 8, w: 94, color: '#38BDF8' },
  { x: 160, w: 100, color: '#818CF8' },
  { x: 318, w: 94, color: '#10B981' },
]

interface ActionPlanVisualProps {
  onOpenQA: () => void
}

const STEPS = [
  {
    id: 'spec',
    num: '۰۱',
    eng: 'Specification',
    title: 'مشخصه‌نویسی + MCP و Skillهای مشترک',
    desc: 'نوشتن Spec ماشین‌خوان و تست‌های قطعی قبل از پرامپت؛ اشتراک Skillهای استاندارد تیم.',
  },
  {
    id: 'exec',
    num: '۰۲',
    eng: 'Agentic Execution',
    title: 'مالکیت خروجی (Product Engineer)',
    desc: 'اجرای سریع با ایجنت و مسئولیت کامل از درک نیاز کاربر تا پایش پروداکشن.',
  },
  {
    id: 'guard',
    num: '۰۳',
    eng: 'Automated Guardrails',
    title: 'گیت‌های سخت‌گیرانه کیفیت و امنیت در CI/CD',
    desc: 'لینتر، تایپ‌چک، اسکن امنیتی SAST و تست پسرفت خودکار + امضای انسانی.',
  },
]

export function ActionPlanVisual({ onOpenQA }: ActionPlanVisualProps) {
  // A work item walks Spec → Execute → Guard; each row ticks as it passes, then it ships.
  // Clicking a row switches to manual checking.
  const run = useAutoCycle(5, 1500)
  const [manual, setManual] = useState<Record<string, boolean> | null>(null)
  const autoChecked = Object.fromEntries(STEPS.map((st, i) => [st.id, run.index > i]))
  const checked = manual ?? autoChecked
  const focus = manual ? null : NODE_BOXES[Math.min(run.index, 2)]
  const shipped = !manual && run.index >= 3

  const toggle = (id: string) => {
    setManual((prev) => {
      const base = prev ?? autoChecked
      return { ...base, [id]: !base[id] }
    })
  }

  return (
    <div className="glass-card rounded-2xl p-5 space-y-3.5 h-full flex flex-col justify-between">
      <div className="flex items-baseline justify-between">
        <h4 className="text-sm font-semibold text-slate-100">چرخه کار تیم از شنبه</h4>
        <span className="font-code text-[11px] text-emerald-400">Spec → Execute → Guard</span>
      </div>

      {/* Live 3-Node Team Loop Schematic */}
      <div dir="ltr">
        <svg viewBox="0 0 420 68" className="w-full h-14 overflow-visible">
          <path d="M 102 34 L 160 34" stroke="rgba(56,189,248,0.28)" strokeWidth="1.5" fill="none" />
          <path d="M 260 34 L 318 34" stroke="rgba(16,185,129,0.32)" strokeWidth="1.5" fill="none" />

          <FlowingPacket path="M 102 34 L 160 34" color="#38BDF8" duration={1.5} />
          <FlowingPacket path="M 260 34 L 318 34" color="#10B981" duration={1.5} delay={0.65} />
          {focus && (
            <motion.rect
              initial={false}
              y={9}
              height={50}
              rx={11}
              fill="none"
              strokeWidth={2}
              animate={{ attrX: focus.x - 3, width: focus.w + 6, stroke: shipped ? '#10B981' : focus.color }}
              transition={{ type: 'spring', stiffness: 140, damping: 18 }}
              style={{ filter: `drop-shadow(0 0 6px ${focus.color})` }}
            />
          )}

          <g transform="translate(8, 12)">
            <rect width="94" height="44" rx="9" fill="#0B0F19" stroke="rgba(56,189,248,0.45)" strokeWidth="1" />
            <text x="47" y="26" textAnchor="middle" className="fill-sky-300 text-[10px] font-code font-medium">
              01 · Spec
            </text>
          </g>
          <g transform="translate(160, 12)">
            <rect width="100" height="44" rx="9" fill="#0B0F19" stroke="rgba(129,140,248,0.45)" strokeWidth="1" />
            <text x="50" y="26" textAnchor="middle" className="fill-indigo-300 text-[10px] font-code font-medium">
              02 · Execute
            </text>
          </g>
          <g transform="translate(318, 12)">
            <rect width="94" height="44" rx="9" fill="#0B0F19" stroke="rgba(16,185,129,0.45)" strokeWidth="1" />
            <text x="47" y="26" textAnchor="middle" className="fill-emerald-300 text-[10px] font-code font-medium">
              03 · Guard
            </text>
          </g>
          {shipped && (
            <motion.g
              key="shipped"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 14 }}
            >
              <circle cx={404} cy={10} r={9} fill="#10B981" />
              <path d="M 399.5 10 L 402.5 13 L 408.5 7" stroke="#052e16" strokeWidth={2} fill="none" strokeLinecap="round" />
            </motion.g>
          )}
        </svg>
      </div>

      <div className="divide-y divide-white/[0.06]">
        {STEPS.map((step) => {
          const isChecked = !!checked[step.id]
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => toggle(step.id)}
              className="w-full text-right py-2.5 first:pt-0.5 flex items-start gap-3 cursor-pointer group"
            >
              <motion.span
                animate={{ scale: isChecked ? [1, 1.15, 1] : 1 }}
                transition={{ duration: 0.25 }}
                className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                  isChecked
                    ? 'bg-emerald-400/15 border-emerald-400/50 text-emerald-400'
                    : 'border-white/[0.15] text-transparent'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
              </motion.span>

              <div className="flex-1 min-w-0 space-y-0.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className={`text-sm font-medium transition-colors ${
                      isChecked ? 'text-slate-100' : 'text-slate-400'
                    }`}
                  >
                    {step.title}
                  </span>
                  <span className="font-code text-[10px] text-slate-500 shrink-0 hidden sm:inline">
                    {step.eng}
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-[1.8]">{step.desc}</p>
              </div>
            </button>
          )
        })}
      </div>

      <motion.button
        type="button"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        onClick={onOpenQA}
        className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-white text-slate-950 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
      >
        <MessageSquare className="w-4 h-4" />
        <span>ورود به حالت پرسش و پاسخ (Q&A)</span>
      </motion.button>
    </div>
  )
}
