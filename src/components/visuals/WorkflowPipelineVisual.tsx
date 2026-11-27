import { useAutoCycle } from '../ui/MotionPrimitives'

const STEPS = [
  { name: 'Issue + Spec', who: 'انسان' },
  { name: 'Plan', who: 'ایجنت، تأیید انسان' },
  { name: 'Sandbox Run', who: 'ایجنت' },
  { name: 'Test + Lint', who: 'CI' },
  { name: 'Agent Review', who: 'ایجنت دوم' },
  { name: 'Human Review', who: 'انسان' },
  { name: 'Deploy', who: 'CI' },
]

const REPO = `repo/
├─ AGENTS.md
├─ .claude/
│  ├─ skills/db-migration/SKILL.md
│  └─ settings.json   # hooks
└─ .mcp.json          # read-only tools`

export function WorkflowPipelineVisual() {
  const { index } = useAutoCycle(STEPS.length, 1300)
  return (
    <div className="glass-card rounded-2xl p-5 h-full flex flex-col justify-between gap-3">
      <h4 className="text-sm font-semibold text-slate-100">مسیر یک تسک</h4>
      <ol className="space-y-1">
        {STEPS.map((step, i) => (
          <li
            key={step.name}
            className={`flex items-center justify-between rounded-lg border px-3 py-1 transition-colors duration-500 ${
              i === index
                ? 'border-indigo-400/60 bg-indigo-400/15'
                : i < index
                  ? 'border-emerald-400/25'
                  : 'border-white/[0.07]'
            }`}
          >
            <span className="font-code text-[12px] text-slate-100" dir="ltr">
              {step.name}
            </span>
            <span className="text-[11px] text-slate-400">{step.who}</span>
          </li>
        ))}
      </ol>
      <pre dir="ltr" className="font-code text-[11px] leading-relaxed text-slate-300 text-left rounded-lg bg-black/30 p-3 overflow-x-auto">
        {REPO}
      </pre>
    </div>
  )
}
