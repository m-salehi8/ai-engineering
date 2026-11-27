import { useState } from 'react'
import { motion } from 'framer-motion'
import { FlowingPacket, useAutoCycle } from '../ui/MotionPrimitives'

const NODES = [
  {
    id: 'mcp-db',
    label: 'MCP: Database',
    x: 76,
    y: 44,
    stroke: '#38BDF8',
    desc: 'اتصال امن به اسکیمای دیتابیس بدون کپی‌پیست دستی کانتکست.',
    example: 'بررسی خودکار Migrationها و ایندکس‌ها پیش از تولید کوئری.',
  },
  {
    id: 'mcp-git',
    label: 'MCP: Git & PR',
    x: 344,
    y: 44,
    stroke: '#818CF8',
    desc: 'خواندن تاریخچه کامیت‌ها، PRها و ساختار ریپو به صورت استاندارد.',
    example: 'تولید توضیحات PR، شناسایی فایل‌های متاثر و ریویو اولیه.',
  },
  {
    id: 'mcp-logs',
    label: 'MCP: Prod Logs',
    x: 76,
    y: 174,
    stroke: '#F43F5E',
    desc: 'دسترسی کنترل‌شده به لاگ‌های خطا (Sentry/Grafana) برای دیباگ سریع.',
    example: 'دریافت Stack Trace پروداکشن و نوشتن خودکار تست بازتولید خطا.',
  },
  {
    id: 'skills',
    label: 'Agent Skills',
    x: 344,
    y: 174,
    stroke: '#10B981',
    desc: 'کد کردن استانداردهای معماری تیم در فایل‌های نسخه‌بندی‌شده ریپو.',
    example: 'الگوی Error Handling، قراردادهای API و چک‌لیست امنیتی تیم.',
  },
  {
    id: 'plugins',
    label: 'Custom Plugins',
    x: 210,
    y: 210,
    stroke: '#F59E0B',
    desc: 'پلاگین‌های اختصاصی برای تولید خودکار تست و گیت‌های کیفی CI.',
    example: 'اجرای خودکار Agent Review روی هر PR پیش از نفر انسانی.',
  },
]

export function AgenticCicdVisual() {
  // The agent core calls one tool at a time (request out, answer back), touring all five.
  const auto = useAutoCycle(NODES.length, 2600)
  const [hoverId, setActiveId] = useState<string | null>(null)
  const activeId = hoverId ?? NODES[auto.index].id
  const current = NODES.find((n) => n.id === activeId) ?? NODES[3]

  const cx = 210
  const cy = 110

  return (
    <div className="glass-card rounded-2xl p-5 space-y-3.5 h-full flex flex-col justify-between">
      <div className="flex items-baseline justify-between">
        <h4 className="text-sm font-semibold text-slate-100">معماری CI/CD نوین</h4>
        <span className="font-code text-[11px] text-sky-400">MCP + Skills + Plugins</span>
      </div>

      <div dir="ltr" onMouseLeave={() => setActiveId(null)}>
        <svg viewBox="0 0 420 240" className="w-full h-44 overflow-visible">
          {/* Bidirectional Luminous Signal Spokes */}
          {NODES.map((node, i) => {
            const isSel = node.id === activeId
            const outPath = `M ${cx} ${cy} L ${node.x} ${node.y}`
            const inPath = `M ${node.x} ${node.y} L ${cx} ${cy}`
            return (
              <g key={`link-${node.id}`}>
                <line
                  x1={cx}
                  y1={cy}
                  x2={node.x}
                  y2={node.y}
                  stroke={isSel ? node.stroke : 'rgba(255,255,255,0.12)'}
                  strokeWidth={isSel ? 1.8 : 1}
                  strokeDasharray={isSel ? undefined : '3 4'}
                />
                <FlowingPacket path={outPath} color={node.stroke} duration={2.0} delay={i * 0.35} radius={2.8} />
                {isSel && (
                  <FlowingPacket path={inPath} color="#E2E8F0" duration={1.7} delay={0.85} radius={2.4} />
                )}
              </g>
            )
          })}

          {/* Gentle Radar Pulse Ring around Agent Core */}
          <motion.circle
            cx={cx}
            cy={cy}
            r="32"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1"
            animate={{ scale: [1, 1.4, 1], opacity: [0.55, 0, 0.55] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
          <circle cx={cx} cy={cy} r="31" fill="#080B12" stroke="rgba(56,189,248,0.65)" strokeWidth="1.2" />
          <text x={cx} y={cy - 2} textAnchor="middle" className="fill-slate-100 text-[9.5px] font-semibold font-code">
            AGENT
          </text>
          <text x={cx} y={cy + 11} textAnchor="middle" className="fill-sky-400 text-[8.5px] font-code">
            CORE
          </text>

          {NODES.map((node) => {
            const isSel = node.id === activeId
            return (
              <g
                key={node.id}
                transform={`translate(${node.x - 56}, ${node.y - 17})`}
                onMouseEnter={() => setActiveId(node.id)}
                onClick={() => setActiveId(node.id)}
                className="cursor-pointer"
              >
                <rect
                  width="112"
                  height="34"
                  rx="9"
                  fill={isSel ? '#111827' : '#0B0F19'}
                  stroke={isSel ? node.stroke : 'rgba(255,255,255,0.12)'}
                  strokeWidth={isSel ? 1.4 : 1}
                />
                <text
                  x="56"
                  y="21"
                  textAnchor="middle"
                  className={`text-[9.5px] font-code ${isSel ? 'fill-white font-semibold' : 'fill-slate-300'}`}
                >
                  {node.label}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      <div className="pt-4 border-t border-white/[0.06] space-y-1 text-xs">
        <div className="flex items-center justify-between">
          <span className="font-code font-medium text-slate-100">{current.label}</span>
          <span className="text-[10px] text-slate-500">ایجنت در حال فراخوانی ابزار…</span>
        </div>
        <p className="text-slate-300 leading-[1.8]">{current.desc}</p>
        <p className="text-slate-500 leading-[1.8]">{current.example}</p>
      </div>
    </div>
  )
}
