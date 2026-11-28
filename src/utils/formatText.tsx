import React from 'react'
import { AccentTone } from '../types/slides'

/**
 * Cleanly isolates Latin/English technical terms and compound expressions
 * (e.g. "Outcome > Output", "$1B ARR / 300", "Agent Skills & Plugins", "MCP = USB-C")
 * inside Persian RTL prose so operators and word order never invert.
 */
const LATIN_TOKEN_REGEX =
  /(\$?[A-Za-z][A-Za-z0-9./:+#_%$=-]*(?:(?:\s+|\s*[&/+=<>:→-]\s*)[A-Za-z0-9./:+#_%$=-]+)*|\$[0-9.,]+[KMBkmb]?(?:\s+[A-Za-z0-9./:+#_%$=-]+)*(?:\s*\/\s*[0-9.,]+)?)/g

export function renderBidiText(text: string): React.ReactNode {
  const parts = text.split(LATIN_TOKEN_REGEX)
  return parts.map((part, index) => {
    if (!part) return null
    if (/^[A-Za-z$]/.test(part)) {
      return <bdi key={index} dir="ltr" className="latin-run">{part}</bdi>
    }
    return <React.Fragment key={index}>{part}</React.Fragment>
  })
}

export const ACCENT_STYLES: Record<
  AccentTone,
  {
    text: string
    bgSoft: string
    border: string
    dot: string
    badge: string
    hex: string
  }
> = {
  cyan: {
    text: 'text-sky-400',
    bgSoft: 'bg-sky-400/[0.07]',
    border: 'border-sky-400/25',
    dot: 'bg-sky-400',
    badge: 'text-sky-300/90',
    hex: '#38BDF8',
  },
  indigo: {
    text: 'text-indigo-400',
    bgSoft: 'bg-indigo-400/[0.07]',
    border: 'border-indigo-400/25',
    dot: 'bg-indigo-400',
    badge: 'text-indigo-300/90',
    hex: '#818CF8',
  },
  emerald: {
    text: 'text-emerald-400',
    bgSoft: 'bg-emerald-400/[0.07]',
    border: 'border-emerald-400/25',
    dot: 'bg-emerald-400',
    badge: 'text-emerald-300/90',
    hex: '#10B981',
  },
  rose: {
    text: 'text-rose-400',
    bgSoft: 'bg-rose-400/[0.07]',
    border: 'border-rose-400/25',
    dot: 'bg-rose-400',
    badge: 'text-rose-300/90',
    hex: '#F43F5E',
  },
}

export function toPersianDigits(value: number | string): string {
  const digits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']
  return String(value).replace(/\d/g, (d) => digits[Number(d)])
}
