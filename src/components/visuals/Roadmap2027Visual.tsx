import { motion } from 'framer-motion'
import { AccentTone } from '../../types/slides'
import { ACCENT_STYLES, toPersianDigits } from '../../utils/formatText'

const PILLARS: { accent: AccentTone; title: string; focus: string; items: string[]; stat: string }[] = [
  { accent: 'cyan', title: 'Harness', focus: 'مهندسی کانتکست', items: ['AGENTS.md کوتاه', 'تایپ‌چک و تست', 'ریویوی LLM'], stat: '۷۵٪ تصمیم‌ها' },
  { accent: 'rose', title: 'Identity', focus: 'امنیت زمان اجرا', items: ['هویت مستقل', 'Least Agency', 'Sandbox'], stat: '۸۲:۱ غیرانسانی' },
  { accent: 'indigo', title: 'Multi-Model', focus: 'حاکمیت و هزینه', items: ['مسیریابی مدل', 'Failover', 'قابلیت خروج'], stat: '۷۰٪+ سه مدل' },
  { accent: 'emerald', title: 'Outcome Evals', focus: 'سنجش ارزش در CI/CD', items: ['سنجش نتیجه', 'Trace به تست', 'گیت انتشار'], stat: '۵۲.۴٪ eval آفلاین' },
]

export function Roadmap2027Visual() {
  return (
    <div className="glass-card rounded-2xl p-5 space-y-4 h-full flex flex-col justify-between">
      <div className="flex items-baseline justify-between">
        <h4 className="text-sm font-semibold text-slate-100">نقشه راه ۴ ستونی</h4>
        <span className="font-code text-[11px] text-sky-400">2027</span>
      </div>
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-2">
        {PILLARS.map((p, i) => {
          const styles = ACCENT_STYLES[p.accent]
          return (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.2, duration: 0.45 }}
              className={`rounded-xl border ${styles.border} ${styles.bgSoft} p-2.5 flex flex-col gap-2`}
              style={{ borderTopColor: styles.hex, borderTopWidth: 2 }}
            >
              <span className={`text-xs ${styles.text}`}>{toPersianDigits(i + 1)}</span>
              <div dir="ltr" className="font-code text-xs font-semibold text-slate-100 text-right">{p.title}</div>
              <div className={`text-[11px] ${styles.badge}`}>{p.focus}</div>
              <ul className="space-y-1 text-[11px] leading-5 text-slate-300 flex-1">
                {p.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <div className={`text-[11px] font-semibold ${styles.text}`}>{p.stat}</div>
            </motion.div>
          )
        })}
      </div>
      <p className="text-[11px] text-slate-400 text-center">مقصد بعدی: اقدامات عملی تیم ما از همین شنبه ←</p>
    </div>
  )
}
