export type AccentTone = 'cyan' | 'indigo' | 'emerald' | 'rose'

export interface SourceLink {
  label: string
  url: string
}

export interface Point {
  title: string
  detail: string
}

export type MetricPlot =
  | { kind: 'estimate' }
  | { kind: 'share'; percent: number }
  | { kind: 'range'; upper: number }
  | { kind: 'index'; change: number; baseline: string; observed: string }

export type Exhibit =
  | { kind: 'metric'; value: string; label: string; plot: MetricPlot }
  | { kind: 'pair'; items: { change: number; label: string; study: string; sample: string }[] }
  | { kind: 'bars'; items: { label: string; percent: number }[] }
  | { kind: 'record'; scene: 'invoice' | 'incident' | 'ownership' | 'scenarios' | 'pipeline' | 'decision' | 'pilot'; label: string; rows: Point[] }

export interface SlideData {
  id: number
  actNumber: number
  actTitle: string
  accent: AccentTone
  durationMinutes: number
  title: string
  focusPoint?: number
  topic: string
  takeaway: string
  subtitle: string
  evidence: string
  exhibit: Exhibit
  caption: string
  points: Point[]
  sources: SourceLink[]
  speakerNotes: string
}
