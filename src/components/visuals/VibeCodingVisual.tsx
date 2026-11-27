import { motion } from 'framer-motion'
import { ArrowUpLeft } from 'lucide-react'
import { useAutoCycle } from '../ui/MotionPrimitives'

const MILESTONES = [
  { date: '2020', name: 'GPT-3', note: 'مدل زبانی کد می‌نویسد', color: '#38BDF8' },
  { date: '2021', name: 'GitHub Copilot', note: 'تکمیل کد داخل ادیتور', color: '#38BDF8' },
  { date: '2022', name: 'ChatGPT', note: 'همه‌گیر شدن ناگهانی', color: '#818CF8' },
  { date: '2023', name: 'GPT-4 · Cursor', note: 'ادیتور AI-First', color: '#818CF8' },
  { date: '2024', name: 'Devin · Bolt · Lovable', note: 'از پرامپت تا اپ کامل', color: '#10B981' },
  { date: '2025', name: 'Claude Code · Codex', note: 'ایجنت تسک را تمام می‌کند', color: '#10B981' },
]

export function VibeCodingVisual() {
  // One slow beat per milestone, then two beats of rest on the full picture before replaying.
  const { index } = useAutoCycle(MILESTONES.length + 2, 2200)
  const active = Math.min(index, MILESTONES.length - 1)
  const ease = [0.4, 0, 0.2, 1] as const

  return (
    <div className="glass-card rounded-2xl p-5 h-full flex flex-col justify-between gap-3">
      <motion.a
        href="https://x.com/karpathy/status/1886192184808149383"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -2 }}
        className="block group pb-3 border-b border-white/[0.06]"
      >
        <div className="flex items-center justify-between mb-1.5">
          <span className="font-code text-[11px] text-slate-500" dir="ltr">
            Andrej Karpathy · Feb 2025
          </span>
          <ArrowUpLeft className="w-4 h-4 text-slate-500 group-hover:text-sky-400" />
        </div>
        <p dir="ltr" className="font-ltr text-left text-[12px] text-slate-300 leading-relaxed">
          “…a new kind of coding I call <span className="text-sky-400">‘vibe coding’</span>, where you fully give
          in to the vibes… and forget that the code even exists.”
        </p>
      </motion.a>

      {/* Launch timeline: the rail fills calmly and a soft highlight glides to the current product */}
      <div className="relative">
        <div className="absolute right-[7px] top-4 bottom-4 w-px bg-white/10" />
        <motion.div
          className="absolute right-[7px] top-4 bottom-4 w-px origin-top bg-gradient-to-b from-sky-400 via-indigo-400 to-emerald-400"
          initial={false}
          animate={{ scaleY: active / (MILESTONES.length - 1) }}
          transition={{ duration: 1.4, ease }}
        />
        <ol className="space-y-1">
          {MILESTONES.map((m, i) => {
            const on = i <= active
            const current = i === active
            return (
              <li key={m.name} className="relative flex items-center gap-3 py-0.5">
                {current && (
                  <motion.div
                    layoutId="vibe-active-row"
                    className="absolute -inset-x-2 inset-y-0 rounded-lg bg-white/[0.04] border border-white/[0.06]"
                    transition={{ duration: 0.9, ease }}
                  />
                )}
                <span className="relative shrink-0 w-[15px] h-[15px]">
                  {current && (
                    <motion.span
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: m.color }}
                      animate={{ scale: [1, 2.2], opacity: [0.35, 0] }}
                      transition={{ duration: 2, ease: 'easeOut', repeat: Infinity }}
                    />
                  )}
                  <motion.span
                    className="absolute inset-0 rounded-full border-2"
                    initial={false}
                    animate={{
                      borderColor: on ? m.color : 'rgba(255,255,255,0.2)',
                      backgroundColor: on && !current ? m.color : '#0B0F19',
                    }}
                    transition={{ duration: 0.8, ease }}
                  />
                </span>
                <motion.div
                  className="relative flex items-center gap-3 min-w-0"
                  initial={false}
                  animate={{ opacity: on ? 1 : 0.3 }}
                  transition={{ duration: 0.8, ease }}
                >
                  <span className="font-code text-[11px] text-slate-500 w-9">{m.date}</span>
                  <div className="min-w-0">
                    <div className="text-[12.5px] font-semibold text-slate-100" dir="ltr">
                      {m.name}
                    </div>
                    <div className="text-[11px] text-slate-400">{m.note}</div>
                  </div>
                </motion.div>
              </li>
            )
          })}
        </ol>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/[0.06]">
        <a href="https://survey.stackoverflow.co/2025/ai" target="_blank" rel="noopener noreferrer">
          <div className="font-code text-sm font-semibold text-amber-300">68% → 64%</div>
          <div className="text-[11px] text-slate-400">AI را تهدید شغلی نمی‌دانند (Stack Overflow)</div>
        </a>
        <a href="https://digitaleconomy.stanford.edu/project/indicators/canaries/" target="_blank" rel="noopener noreferrer">
          <div className="font-code text-sm font-semibold text-rose-300">19%</div>
          <div className="text-[11px] text-slate-400">شکاف اشتغال ۲۲ تا ۲۵ ساله‌ها در مشاغل پرمواجهه (Stanford)</div>
        </a>
      </div>
    </div>
  )
}
