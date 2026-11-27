import { motion } from 'framer-motion'
import { FlowingPacket, useAutoCycle } from '../ui/MotionPrimitives'

// Three lanes per fleet node, each finishing at its own pace: many tasks run at once.
function Lanes({ color, speeds }: { color: string; speeds: number[] }) {
  return (
    <>
      {speeds.map((d, i) => (
        <g key={i}>
          <rect x={14} y={22 + i * 4} width={116} height={2} rx={1} fill="rgba(255,255,255,0.06)" />
          <motion.rect
            x={14}
            y={22 + i * 4}
            height={2}
            rx={1}
            fill={color}
            initial={{ width: 0 }}
            animate={{ width: [0, 116, 116] }}
            transition={{ duration: d, times: [0, 0.85, 1], repeat: Infinity, delay: i * 0.3 }}
          />
        </g>
      ))}
    </>
  )
}

export function AiNativeTeamsVisual() {
  const merged = useAutoCycle(1000, 700)
  return (
    <div className="glass-card rounded-2xl p-5 space-y-4 h-full flex flex-col justify-between">
      <div className="flex items-baseline justify-between">
        <h4 className="text-sm font-semibold text-slate-100">
          هرم سنتی در برابر ناوگان AI-Native
        </h4>
        <span className="font-code text-[11px] text-sky-400">HBS 26-090</span>
      </div>

      {/* Live Agent-Fleet Schematic (1 Engineer -> Parallel Agents) */}
      <div dir="ltr" className="py-1">
        <svg viewBox="0 0 420 138" className="w-full h-32 overflow-visible">
          <path d="M 118 69 C 175 69, 195 24, 268 24" stroke="rgba(56,189,248,0.32)" strokeWidth="1.4" fill="none" />
          <path d="M 118 69 L 268 69" stroke="rgba(129,140,248,0.32)" strokeWidth="1.4" fill="none" />
          <path d="M 118 69 C 175 69, 195 114, 268 114" stroke="rgba(16,185,129,0.32)" strokeWidth="1.4" fill="none" />

          <FlowingPacket path="M 118 69 C 175 69, 195 24, 268 24" color="#38BDF8" duration={1.9} />
          <FlowingPacket path="M 118 69 L 268 69" color="#818CF8" duration={1.7} delay={0.45} />
          <FlowingPacket path="M 118 69 C 175 69, 195 114, 268 114" color="#10B981" duration={1.9} delay={0.9} />

          {/* Engineer Core */}
          <g transform="translate(8, 39)">
            <rect width="110" height="60" rx="12" fill="#0B0F19" stroke="rgba(56,189,248,0.5)" strokeWidth="1.2" />
            <text x="55" y="26" textAnchor="middle" className="fill-slate-100 text-[10px] font-code font-medium">
              1 Staff Eng
            </text>
            <text x="55" y="43" textAnchor="middle" className="fill-sky-400 text-[9px]">
              چگالی نخبه +۱۳٪
            </text>
          </g>

          {/* Parallel Agent Fleet Nodes */}
          <g transform="translate(268, 6)">
            <rect width="144" height="36" rx="9" fill="#0B0F19" stroke="rgba(56,189,248,0.35)" strokeWidth="1" />
            <Lanes color="#38BDF8" speeds={[1.6, 2.3, 1.9]} />
            <text x="72" y="15" textAnchor="middle" className="fill-sky-300 text-[9.5px] font-code">
              Coding Agents ×15
            </text>
          </g>
          <g transform="translate(268, 51)">
            <rect width="144" height="36" rx="9" fill="#0B0F19" stroke="rgba(129,140,248,0.35)" strokeWidth="1" />
            <Lanes color="#818CF8" speeds={[2.1, 1.7, 2.6]} />
            <text x="72" y="15" textAnchor="middle" className="fill-indigo-300 text-[9.5px] font-code">
              Test & QA Agents
            </text>
          </g>
          <g transform="translate(268, 96)">
            <rect width="144" height="36" rx="9" fill="#0B0F19" stroke="rgba(16,185,129,0.35)" strokeWidth="1" />
            <text x="72" y="16" textAnchor="middle" className="fill-emerald-300 text-[9.5px] font-code">
              Auto-Merge (DRS)
            </text>
            <motion.text
              key={merged.tick}
              x="72"
              y="29"
              textAnchor="middle"
              className="fill-emerald-400 text-[9px] font-code font-semibold"
              initial={{ opacity: 0.4, scale: 1.25 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              {`✓ ${merged.tick + 1} PRs merged`}
            </motion.text>
          </g>
        </svg>
      </div>

      {/* Anthropic monorepo: merged changes per day outgrew git */}
      <a
        href="https://www.anthropic.com/engineering/redesigning-source-control"
        target="_blank"
        rel="noopener noreferrer"
        className="block space-y-1.5 pt-3 border-t border-white/[0.06]"
      >
        <div className="flex items-baseline justify-between text-xs">
          <span className="text-slate-300 font-medium">merge روزانه در Anthropic ۲۰۲۶</span>
          <span className="text-rose-300 text-[11px]">git گلوگاه شد</span>
        </div>
        {[
          { label: 'May', value: '~2,500', width: '8%', color: '#818CF8' },
          { label: 'Sep', value: '30,000+', width: '100%', color: '#F43F5E' },
        ].map((row, i) => (
          <div key={row.label} dir="ltr" className="flex items-center gap-2 font-code text-[11px] text-slate-400">
            <span className="w-7">{row.label}</span>
            <div className="flex-1 h-2 rounded bg-white/[0.05] overflow-hidden">
              <motion.div
                className="h-full rounded"
                style={{ backgroundColor: row.color }}
                initial={{ width: 0 }}
                animate={{ width: row.width }}
                transition={{ duration: 1.1, delay: 0.4 + i * 0.5 }}
              />
            </div>
            <span className="w-14 text-right">{row.value}</span>
          </div>
        ))}
      </a>

      {/* HBS & Cursor Compact Stats */}
      <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/[0.06] text-xs">
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="text-slate-500 text-[11px]">پرسنل کمتر</div>
          <div className="font-code text-sky-400 font-semibold mt-0.5">-25%</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="text-slate-500 text-[11px]">مدیر میانی کمتر</div>
          <div className="font-code text-indigo-300 font-semibold mt-0.5">-15%</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div className="text-slate-500 text-[11px]">سرانه Cursor</div>
          <div className="text-emerald-400 font-semibold mt-0.5">
            <span className="font-code">$3.3M</span> / نفر
          </div>
        </motion.div>
      </div>
    </div>
  )
}
