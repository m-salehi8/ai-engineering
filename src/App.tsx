import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { SLIDES } from './data/slidesData'
import { TopProgressBar } from './components/TopProgressBar'
import { BottomToolbar } from './components/BottomToolbar'
import { SlidePage } from './components/SlidePage'
import { SpeakerNotesDrawer } from './components/SpeakerNotesDrawer'
import { SlideOverviewModal } from './components/SlideOverviewModal'
import { QAModeOverlay } from './components/QAModeOverlay'
import type { CSSProperties } from 'react'

// Slides are laid out on a fixed-width canvas, then scaled to fill the screen like a real deck.
const DESIGN_W = 1240

function useFitToScreen() {
  const stageRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [fit, setFit] = useState<{ s: number; h: number; w: number } | null>(null)

  useLayoutEffect(() => {
    const stage = stageRef.current
    const content = contentRef.current
    if (!stage || !content) return
    const update = () => {
      const cs = getComputedStyle(stage)
      const w = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
      const h = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)
      if (w <= 0 || h <= 0) return
      const designWidth = w >= 1000 ? DESIGN_W : w
      const canvasH = Math.max((designWidth * h) / w, content.offsetHeight)
      setFit({ s: Math.min(w / designWidth, h / canvasH), h: canvasH, w: designWidth })
    }
    const ro = new ResizeObserver(update)
    ro.observe(stage)
    ro.observe(content)
    return () => ro.disconnect()
  }, [])

  return { stageRef, contentRef, fit }
}

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [checked, setChecked] = useState<string[]>([])
  const [direction, setDirection] = useState(1)
  const [isNotesOpen, setIsNotesOpen] = useState(false)
  const [isOverviewOpen, setIsOverviewOpen] = useState(false)
  const [isQAOpen, setIsQAOpen] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [isTimerRunning, setIsTimerRunning] = useState(true)

  useEffect(() => {
    if (!isTimerRunning) return
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [isTimerRunning])

  const goToSlide = useCallback(
    (targetIndex: number) => {
      if (targetIndex < 0 || targetIndex >= SLIDES.length || targetIndex === currentIndex) return
      setDirection(targetIndex > currentIndex ? 1 : -1)
      setCurrentIndex(targetIndex)
    },
    [currentIndex],
  )

  const handleNext = useCallback(() => {
    if (currentIndex < SLIDES.length - 1) {
      setDirection(1)
      setCurrentIndex((i) => i + 1)
    }
  }, [currentIndex])

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setDirection(-1)
      setCurrentIndex((i) => i - 1)
    }
  }, [currentIndex])

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {})
    } else {
      document.exitFullscreen?.().catch(() => {})
    }
  }, [])

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.querySelector('dialog[open]')) return
      if (e.target instanceof HTMLTextAreaElement) return
      if (e.target instanceof HTMLInputElement && (e.target.type !== 'checkbox' || e.key === ' ')) return
      if (e.key === ' ' && e.target instanceof HTMLButtonElement) return

      if (e.key === 'Escape') {
        if (isQAOpen) setIsQAOpen(false)
        else if (isOverviewOpen) setIsOverviewOpen(false)
        else if (isNotesOpen) setIsNotesOpen(false)
        return
      }

      if (isOverviewOpen || isQAOpen) return

      if (e.key === 'ArrowLeft' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault()
        handleNext()
      } else if (e.key === 'ArrowRight' || e.key === 'PageUp') {
        e.preventDefault()
        handlePrev()
      } else if (e.key === 's' || e.key === 'S' || e.key === 'س') {
        e.preventDefault()
        setIsNotesOpen((prev) => !prev)
      } else if (e.key === 'g' || e.key === 'G' || e.key === 'ل') {
        e.preventDefault()
        setIsOverviewOpen((prev) => !prev)
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault()
        toggleFullscreen()
      } else if (e.key === 'q' || e.key === 'Q') {
        e.preventDefault()
        setIsQAOpen((prev) => !prev)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleNext, handlePrev, isNotesOpen, isOverviewOpen, isQAOpen, toggleFullscreen])

  const slide = SLIDES[currentIndex]
  const accents = { cyan: '#50d8fc', indigo: '#ae9eff', emerald: '#55e3b1', rose: '#ff829c' }
  const { stageRef, contentRef, fit } = useFitToScreen()

  useEffect(() => { stageRef.current?.scrollTo(0, 0) }, [currentIndex, stageRef])

  return (
    <MotionConfig reducedMotion="user">
    <div className="deck relative h-dvh w-full overflow-hidden flex flex-col" style={{ '--ink': accents[slide.accent] } as CSSProperties}>
      <div className="blueprint-light" aria-hidden="true" />
      <TopProgressBar
        slide={slide}
        currentIndex={currentIndex}
        totalSlides={SLIDES.length}
      />

      {/* Single-Viewport Main Slide Stage — safe vertical centering via my-auto */}
      <main
        ref={stageRef}
        className={`relative z-10 flex-1 min-h-0 px-5 sm:px-8 lg:px-12 py-3 sm:py-5 flex flex-col ${
          fit ? 'overflow-hidden' : 'overflow-y-auto'
        }`}
      >
        <div
          className="m-auto relative"
          style={fit ? { width: fit.w * fit.s, height: fit.h * fit.s } : { width: '100%', maxWidth: '80rem' }}
        >
        <div
          className="flex items-center"
          style={
            fit
              ? { position: 'absolute', top: 0, left: 0, width: fit.w, height: fit.h, transform: `scale(${fit.s})`, transformOrigin: '0 0' }
              : undefined
          }
        >
        <div ref={contentRef} className="w-full">
          <motion.div key={slide.id} initial={{ opacity: 0, x: direction * -26 }}
            animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.42, ease: [0.2, 0.72, 0.22, 1] }}>
            <SlidePage slide={slide} checklist={{ checked, toggle: (title) => setChecked(items =>
              items.includes(title) ? items.filter(item => item !== title) : [...items, title]) }} onOpenQA={() => setIsQAOpen(true)} />
          </motion.div>
        </div>
        </div>
        </div>
      </main>

      <SpeakerNotesDrawer
        isOpen={isNotesOpen}
        onClose={() => setIsNotesOpen(false)}
        slide={slide}
        elapsedSeconds={elapsedSeconds}
        isTimerRunning={isTimerRunning}
        onToggleTimer={() => setIsTimerRunning((r) => !r)}
        onResetTimer={() => setElapsedSeconds(0)}
      />

      <BottomToolbar
        currentIndex={currentIndex}
        totalSlides={SLIDES.length}
        onPrev={handlePrev}
        onNext={handleNext}
        isNotesOpen={isNotesOpen}
        onToggleNotes={() => setIsNotesOpen((prev) => !prev)}
        onOpenOverview={() => setIsOverviewOpen(true)}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        elapsedSeconds={elapsedSeconds}
      />

      <SlideOverviewModal
        isOpen={isOverviewOpen}
        onClose={() => setIsOverviewOpen(false)}
        currentIndex={currentIndex}
        onSelectSlide={goToSlide}
      />

      <QAModeOverlay isOpen={isQAOpen} onClose={() => setIsQAOpen(false)} />
    </div>
    <div className="print-deck">
      {SLIDES.map((page) => (
        <article className="print-sheet" key={page.id} style={{ '--ink': accents[page.accent] } as CSSProperties}>
          <header>{page.actTitle}<span>{page.id.toLocaleString('fa-IR')} / {SLIDES.length.toLocaleString('fa-IR')}</span></header>
          <SlidePage slide={page} />
        </article>
      ))}
    </div>
    </MotionConfig>
  )
}
