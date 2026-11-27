import { useState } from 'react'
import { motion } from 'framer-motion'
import { FlowingPacket, useAutoCycle } from '../ui/MotionPrimitives'

const ROUND_MS = 4200
const HIT_S = 1.8 // time for a threat to reach the layer that stops it
const EDGE = (x: number) => x - 46 // left edge of a layer box, where the threat is stopped

const LAYERS = [
  {
    id: 'sandbox',
    step: '۰۱',
    title: 'محیط ایزوله ایجنت (Sandbox)',
    eng: 'Sandbox',
    x: 46,
    color: '#38BDF8',
    threat: 'حذف دیتابیس، دستورات مخرب و Excessive Agency',
    control: 'اجرای ایجنت در کانتینر بدون دسترسی به شبکه پروداکشن و Secretهای اصلی.',
  },
  {
    id: 'supply',
    step: '۰۲',
    title: 'محافظ پرامپت و پکیج‌ها',
    eng: 'Prompt Guard',
    x: 154,
    color: '#818CF8',
    threat: 'پکیج‌های توهمی (Slopsquatting) و Prompt Injection',
    control: 'قفل کردن Registry داخلی و اعتبارسنجی خودکار تمام dependencyهای جدید.',
  },
  {
    id: 'sast',
    step: '۰۳',
    title: 'اسکن خودکار در CI/CD',
    eng: 'SAST / Secrets',
    x: 262,
    color: '#F43F5E',
    threat: 'SQLi، احراز هویت ناقص و لو رفتن کلیدهای محیطی',
    control: 'بلاک خودکار Pull Request هنگام شناسایی آسیب‌پذیری یا توکن هاردکدشده.',
  },
  {
    id: 'human',
    step: '۰۴',
    title: 'مالکیت و امضای انسانی',
    eng: 'Human Sign-Off',
    x: 370,
    color: '#10B981',
    threat: 'اعتمادبه‌نفس کاذب روی کدهای ظاهراً تمیز اما آسیب‌پذیر',
    control: 'هیچ کد AI بدون مالکیت شفاف و تایید مهندس انسانی حق مرج شدن ندارد.',
  },
] as const

export function AiSecurityVisual() {
  // Each round a red threat enters the pipe and is stopped at a different layer; clean code (green) passes.
  const round = useAutoCycle(LAYERS.length, ROUND_MS)
  const [hoverLayer, setActiveLayer] = useState<string | null>(null)
  const blocker = LAYERS[round.index]
  const activeLayer = hoverLayer ?? blocker.id
  const current = LAYERS.find((l) => l.id === activeLayer) ?? LAYERS[0]

  return (
    <div className="glass-card rounded-2xl p-5 space-y-4 h-full flex flex-col justify-between">
      <div className="flex items-baseline justify-between">
        <h4 className="text-sm font-semibold text-slate-100">
          پایپ‌لاین دفاع در عمق (Defense-in-Depth)
        </h4>
        <span className="font-code text-[11px] text-rose-400">OWASP · Zero-Trust</span>
      </div>

      {/* Living Horizontal Security Gate Pipeline */}
      <div dir="ltr" className="py-1" onMouseLeave={() => setActiveLayer(null)}>
        <svg viewBox="0 0 420 82" className="w-full h-20 overflow-visible">
          <path d="M 46 41 L 370 41" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" fill="none" />
          <FlowingPacket path="M 46 41 L 370 41" color="#10B981" duration={4.2} delay={2.1} radius={2.8} />

          <g key={`t-${round.tick}`}>
            {/* Threat packet runs from outside the pipe into the blocking layer */}
            <motion.circle
              cy={41}
              r={4}
              fill="#F43F5E"
              initial={{ cx: -30, opacity: 1 }}
              animate={{ cx: EDGE(blocker.x), opacity: [1, 1, 0] }}
              transition={{ duration: HIT_S, ease: [0.4, 0, 0.2, 1], opacity: { duration: HIT_S + 0.1, times: [0, 0.9, 1] } }}
              style={{ filter: 'drop-shadow(0 0 5px #F43F5E)' }}
            />
          </g>
          {LAYERS.map((layer) => {
            const isSel = layer.id === activeLayer
            return (
              <g
                key={layer.id}
                transform={`translate(${layer.x - 42}, 15)`}
                onMouseEnter={() => setActiveLayer(layer.id)}
                onClick={() => setActiveLayer(layer.id)}
                className="cursor-pointer"
              >
                <rect
                  width="84"
                  height="52"
                  rx="10"
                  fill={isSel ? '#111827' : '#0B0F19'}
                  stroke={isSel ? layer.color : 'rgba(255,255,255,0.14)'}
                  strokeWidth={isSel ? 1.5 : 1}
                />
                <text
                  x="42"
                  y="23"
                  textAnchor="middle"
                  className="fill-slate-100 text-[9.5px] font-code font-medium"
                >
                  {layer.eng}
                </text>
                <text x="42" y="39" textAnchor="middle" className="fill-slate-500 text-[9px]">
                  لایه {layer.step}
                </text>
              </g>
            )
          })}

          <g key={round.tick}>
            {/* Impact: the layer flashes red and the threat shatters */}
            <motion.rect
              x={blocker.x - 42}
              y={15}
              width={84}
              height={52}
              rx={10}
              fill="rgba(244,63,94,0.18)"
              stroke="#F43F5E"
              strokeWidth={2}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1.4, delay: HIT_S }}
            />
            <motion.circle
              cx={EDGE(blocker.x)}
              cy={41}
              fill="none"
              stroke="#F43F5E"
              strokeWidth={2}
              initial={{ r: 2, opacity: 0 }}
              animate={{ r: 18, opacity: [0, 1, 0] }}
              transition={{ duration: 0.9, delay: HIT_S }}
            />
            <motion.text
              x={blocker.x}
              y={10}
              textAnchor="middle"
              className="fill-rose-400 text-[10px] font-code font-semibold"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: [0, 1, 1, 0], y: 0 }}
              transition={{ duration: 2.2, delay: HIT_S, times: [0, 0.15, 0.8, 1] }}
            >
              ✕ BLOCKED
            </motion.text>
          </g>
        </svg>
      </div>

      {/* Minimal Selector List */}
      <div className="grid grid-cols-2 gap-2" onMouseLeave={() => setActiveLayer(null)}>
        {LAYERS.map((layer) => {
          const isActive = layer.id === activeLayer
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => setActiveLayer(layer.id)}
              onMouseEnter={() => setActiveLayer(layer.id)}
              className="relative text-right py-2 px-3 rounded-lg border border-white/[0.06] text-xs cursor-pointer transition-colors"
            >
              {isActive && (
                <motion.div
                  layoutId="security-active-tab"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-white/[0.06] border border-white/[0.15] pointer-events-none"
                />
              )}
              <span className={`relative z-10 ${isActive ? 'text-slate-100 font-medium' : 'text-slate-400'}`}>
                {layer.step}. {layer.title}
              </span>
            </button>
          )
        })}
      </div>

      {/* Active Layer Detail */}
      <div className="pt-4 border-t border-white/[0.06] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div className="space-y-1">
          <span className="text-rose-400 font-medium block">تهدید هدف</span>
          <span className="text-slate-400 leading-[1.8]">{current.threat}</span>
        </div>
        <div className="space-y-1">
          <span className="text-emerald-400 font-medium block">گاردریل اجرایی</span>
          <span className="text-slate-300 leading-[1.8]">{current.control}</span>
        </div>
      </div>
    </div>
  )
}
