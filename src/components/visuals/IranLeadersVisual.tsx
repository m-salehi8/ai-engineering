import { motion } from 'framer-motion'
import { useAutoCycle } from '../ui/MotionPrimitives'

// Each leader's point maps to one role in the AI-era team; the cycle highlights the pair together.
const LEADERS = [
  {
    name: 'ابراهیم نبیئی',
    role: 'CTO علی‌بابا',
    quote: '«از مسئله شروع کنید، نه از ابزار.»',
    teamRole: 'مالک مسئله',
    teamDesc: 'Spec و معیار پذیرش',
    color: '#34D399',
  },
  {
    name: 'هومن محمدی',
    role: 'مهندس سابق متا',
    quote: '«درک کلان سیستم، مرز واقعی سنیور و جونیور است.»',
    teamRole: 'مالک سیستم',
    teamDesc: 'معماری و مرز سرویس‌ها',
    color: '#818CF8',
  },
  {
    name: 'جادی میرمیرانی',
    role: 'رویداد چارگون',
    quote: '«کدر سنتی دیگر نیست؛ گلوگاه واقعی وریفیکیشن است.»',
    teamRole: 'وریفایر',
    teamDesc: 'تست، ریویو و امنیت',
    color: '#38BDF8',
  },
]

export function IranLeadersVisual() {
  const { index: active } = useAutoCycle(LEADERS.length, 3200)
  return (
    <div className="glass-card rounded-2xl p-5 space-y-4 h-full flex flex-col justify-between">
      <h4 className="text-sm font-semibold text-slate-100">از حرف رهبران فنی تا چیدمان تیم</h4>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        {LEADERS.map((l, i) => (
          <motion.div
            key={l.name}
            animate={{ opacity: active === i ? 1 : 0.45, borderColor: active === i ? l.color : 'rgba(255,255,255,0.08)' }}
            className="rounded-xl border p-3 space-y-1 bg-white/[0.02]"
          >
            <div className="font-medium" style={{ color: l.color }}>
              {l.name} <span className="text-slate-500 font-normal">({l.role})</span>
            </div>
            <p className="text-slate-300 leading-[1.75]">{l.quote}</p>
          </motion.div>
        ))}
      </div>

      {/* Team pod: three human owners around a shared AI agent layer */}
      <div className="pt-4 border-t border-white/[0.06] space-y-3">
        <div className="text-[11px] text-slate-500">پاد AI-Native پیشنهادی (۳ تا ۵ نفر)</div>
        <div className="grid grid-cols-3 gap-3">
          {LEADERS.map((l, i) => (
            <motion.div
              key={l.teamRole}
              animate={{ scale: active === i ? 1.04 : 1, boxShadow: active === i ? `0 0 14px ${l.color}55` : '0 0 0 transparent' }}
              className="rounded-xl border border-white/10 bg-[#0B0F19] p-2.5 text-center"
            >
              <div className="text-xs font-semibold" style={{ color: l.color }}>
                {l.teamRole}
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">{l.teamDesc}</div>
            </motion.div>
          ))}
        </div>
        <div className="rounded-xl border border-dashed border-amber-400/40 bg-amber-400/[0.05] p-2.5 text-center text-xs">
          <span className="text-amber-300 font-medium">لایه ایجنت‌ها</span>
          <span className="text-slate-400"> · تولید کد، تست اولیه و مستندسازی زیر نظر سه مالک انسانی</span>
        </div>
      </div>
    </div>
  )
}
