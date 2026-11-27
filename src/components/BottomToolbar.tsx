import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Mic,
} from 'lucide-react'

interface BottomToolbarProps {
  currentIndex: number
  totalSlides: number
  onPrev: () => void
  onNext: () => void
  isNotesOpen: boolean
  onToggleNotes: () => void
  onOpenOverview: () => void
  isFullscreen: boolean
  onToggleFullscreen: () => void
  elapsedSeconds: number
}

function formatMiniTimer(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60)
  const secs = totalSeconds % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export function BottomToolbar({
  currentIndex,
  totalSlides,
  onPrev,
  onNext,
  isNotesOpen,
  onToggleNotes,
  onOpenOverview,
  isFullscreen,
  onToggleFullscreen,
  elapsedSeconds,
}: BottomToolbarProps) {
  return (
    <footer className="relative z-30 shrink-0 h-11 px-5 sm:px-8 lg:px-10">
      <div className="max-w-7xl mx-auto h-full border-t border-white/[0.06] flex items-center justify-between gap-3">
        {/* Minimalist Prev / Next */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onPrev}
            disabled={currentIndex === 0}
            title="اسلاید قبلی (ArrowRight)"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/[0.04] disabled:opacity-25 disabled:pointer-events-none text-xs transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
            <span className="hidden sm:inline">قبلی</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={currentIndex === totalSlides - 1}
            title="اسلاید بعدی (ArrowLeft / Space)"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-slate-200 hover:text-white hover:bg-white/[0.06] disabled:opacity-25 disabled:pointer-events-none text-xs font-medium transition-colors cursor-pointer"
          >
            <span className="hidden sm:inline">بعدی</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Minimalist step indicator */}
        <div className="hidden md:flex items-center gap-1.5">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <span
              key={idx}
              className={`h-1 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? 'w-5 bg-slate-200'
                  : idx < currentIndex
                    ? 'w-1 bg-slate-600'
                    : 'w-1 bg-white/[0.12]'
              }`}
            />
          ))}
        </div>

        {/* Quiet Presenter Controls */}
        <div className="flex items-center gap-1.5">
          <span className="hidden sm:inline-block font-code text-[11px] text-slate-500 ml-2">
            {formatMiniTimer(elapsedSeconds)}
          </span>

          <button
            type="button"
            onClick={onToggleNotes}
            title="یادداشت سخنران (S)"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
              isNotesOpen
                ? 'bg-white/[0.08] text-slate-100'
                : 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.04]'
            }`}
          >
            <Mic className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">یادداشت</span>
          </button>

          <button
            type="button"
            onClick={onOpenOverview}
            title="فهرست اسلایدها (G)"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/[0.04] transition-colors cursor-pointer"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            title="تمام‌صفحه (F)"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/[0.04] transition-colors cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </footer>
  )
}
