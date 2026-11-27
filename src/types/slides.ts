export type AccentTone = 'cyan' | 'indigo' | 'emerald' | 'rose'

export interface SourceLink {
  label: string
  url: string
}

export interface BulletPoint {
  id: string
  lead?: string
  text: string
  highlight?: string
  sources: SourceLink[]
}

export interface SlideData {
  id: number
  actNumber: number
  actTitle: string
  badge: string
  title: string
  subtitle: string
  accent: AccentTone
  durationMinutes: number
  bullets: BulletPoint[]
  speakerNotes: string
  keyTakeaway?: string
  visualType:
    | 'intro'
    | 'offline-readiness'
    | 'workflow-pipeline'
    | 'vibe-coding'
    | 'speed-illusion'
    | 'maintainability-gap'
    | 'production-disasters'
    | 'ai-security'
    | 'ai-native-teams'
    | 'product-engineer'
    | 'junior-squeeze'
    | 'iran-market'
    | 'iran-leaders'
    | 'jevons-oring'
    | 'agentic-cicd'
    | 'maturity-funnel'
    | 'workforce-split'
    | 'roadmap-2027'
    | 'action-plan'
}
