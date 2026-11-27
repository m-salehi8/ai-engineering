import { useEffect, useState } from 'react'
import { animate } from 'framer-motion'

interface AnimatedNumberProps {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}

export function AnimatedNumber({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 0.35,
  className = '',
}: AnimatedNumberProps) {
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(latest),
    })
    return () => controls.stop()
  }, [value, duration])

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString()

  return (
    <span className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}

/**
 * Steps through `count` story beats on a timer so a visual can play its idea on its own
 * while the presenter talks. `tick` keeps counting up and can key one-shot animations.
 */
export function useAutoCycle(count: number, intervalMs: number) {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs])
  return { index: tick % count, tick }
}

interface FlowingPacketProps {
  path: string
  color: string
  duration?: number
  delay?: number
  radius?: number
}

/**
 * Pure 60fps SVG packet that glides smoothly along any curved/straight SVG path
 * with a soft luminous halo. Uses a negative begin offset so delayed packets
 * start immediately in-phase on the path instead of sitting at (0,0).
 */
export function FlowingPacket({
  path,
  color,
  duration = 2.2,
  delay = 0,
  radius = 3,
}: FlowingPacketProps) {
  const beginOffset = delay > 0 ? `-${delay}s` : '0s'
  return (
    <g>
      {/* Soft luminous halo */}
      <circle r={radius * 2.4} fill={color} opacity="0.22">
        <animateMotion
          dur={`${duration}s`}
          begin={beginOffset}
          repeatCount="indefinite"
          path={path}
        />
      </circle>
      {/* Crisp core dot */}
      <circle r={radius} fill={color}>
        <animateMotion
          dur={`${duration}s`}
          begin={beginOffset}
          repeatCount="indefinite"
          path={path}
        />
      </circle>
    </g>
  )
}
