import { motion } from 'framer-motion'

const SIDES = [
  {
    title: 'مهندس مجهز به معماری + AI',
    tag: 'دستمزد و تقاضا ↑',
    text: 'text-emerald-400',
    bar: 'bg-emerald-400',
    border: 'border-emerald-400/25',
    from: 24,
    stats: [
      { label: 'مزیت دستمزدی مهارت AI', value: '+۶۲٪', pct: 62, source: 'PwC' },
      { label: 'تقاضای ساخت و اتوماسیون', value: '+۵۱٪', pct: 51, source: 'Workday' },
      { label: 'مزیت AI در سطح Staff', value: '+۱۸.۷٪', pct: 18.7, source: 'Levels.fyi 2025' },
      { label: 'اعتماد Front-Runners به مدیریت', value: '۷۵٪', pct: 75, source: 'PwC' },
    ],
  },
  {
    title: 'تیم بدون بازطراحی فرآیند',
    tag: 'فشار و فرسودگی ↑',
    text: 'text-rose-400',
    bar: 'bg-rose-400',
    border: 'border-rose-400/25',
    from: -24,
    stats: [
      { label: 'Brain Fry در مهندسی نرم‌افزار', value: '۱۷٪', pct: 17, source: 'BCG' },
      { label: 'خطای بزرگ بیشتر در مبتلایان', value: '+۳۹٪', pct: 39, source: 'BCG' },
      { label: 'توسعه‌دهندگان خوشحال', value: '۲۲٪', pct: 22, source: 'Stack Overflow' },
      { label: 'اعتماد Engine Room به مدیریت', value: '۳۳٪', pct: 33, source: 'PwC' },
    ],
  },
]

export function WorkforceSplitVisual() {
  return (
    <div className="glass-card rounded-2xl p-5 space-y-4 h-full flex flex-col justify-between">
      <h4 className="text-sm font-semibold text-slate-100">دو روایت از یک بازار کار</h4>
      <div className="grid grid-cols-2 gap-3">
        {SIDES.map((side) => (
          <motion.div
            key={side.title}
            initial={{ opacity: 0, x: side.from }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className={`rounded-xl border ${side.border} bg-white/[0.02] p-3 space-y-3`}
          >
            <div>
              <div className="text-xs font-semibold text-slate-100">{side.title}</div>
              <div className={`text-[11px] mt-1 ${side.text}`}>{side.tag}</div>
            </div>
            {side.stats.map((s, i) => (
              <div key={s.label}>
                <div className={`text-lg font-semibold ${side.text}`}>{s.value}</div>
                <div className="text-[11px] leading-5 text-slate-300">{s.label}</div>
                <div className="h-1 rounded bg-white/[0.06] overflow-hidden my-1">
                  <motion.div
                    className={`h-full ${side.bar}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${s.pct}%` }}
                    transition={{ delay: 0.3 + i * 0.15, duration: 0.6 }}
                  />
                </div>
                <div className="font-code text-[10px] text-slate-500">{s.source}</div>
              </div>
            ))}
          </motion.div>
        ))}
      </div>
      <p className="text-[10px] text-slate-500">آمارها از جامعه‌های آماری متفاوت‌اند و مقایسه مستقیم یک گروه نیستند.</p>
    </div>
  )
}
