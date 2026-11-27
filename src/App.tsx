import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { SLIDES } from './data/slidesData'
import { TopProgressBar } from './components/TopProgressBar'
import { BottomToolbar } from './components/BottomToolbar'
import { SlideBullets } from './components/SlideBullets'
import { SlideVisualRenderer } from './components/SlideVisualRenderer'
import { SpeakerNotesDrawer } from './components/SpeakerNotesDrawer'
import { SlideOverviewModal } from './components/SlideOverviewModal'
import { QAModeOverlay } from './components/QAModeOverlay'
import { ACCENT_STYLES, renderBidiText, toPersianDigits } from './utils/formatText'

// Slides are laid out on a fixed-width canvas, then scaled to fill the screen like a real deck.
const DESIGN_W = 1240

function useFitToScreen() {
  const stageRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [fit, setFit] = useState<{ s: number; h: number } | null>(null)

  useLayoutEffect(() => {
    const stage = stageRef.current
    const content = contentRef.current
    if (!stage || !content) return
    const update = () => {
      const cs = getComputedStyle(stage)
      const w = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
      const h = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)
      if (w < 1000 || h < 400) return setFit(null) // small screens keep the normal responsive flow
      const canvasH = Math.max((DESIGN_W * h) / w, content.offsetHeight)
      setFit({ s: Math.min(w / DESIGN_W, h / canvasH), h: canvasH })
    }
    const ro = new ResizeObserver(update)
    ro.observe(stage)
    ro.observe(content)
    return () => ro.disconnect()
  }, [])

  return { stageRef, contentRef, fit }
}

const EASE = [0.22, 1, 0.36, 1] as const

// One orchestrated sequence per slide: number → title → rule → subtitle → content.
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? -70 : 70,
    opacity: 0,
    filter: 'blur(10px)',
  }),
  center: {
    x: 0,
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.55, ease: EASE, staggerChildren: 0.09 },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? 50 : -50,
    opacity: 0,
    filter: 'blur(8px)',
    transition: { duration: 0.25, ease: 'easeIn' as const },
  }),
}

const numeralVariants = {
  enter: { opacity: 0, scale: 0.4, rotate: -12 },
  center: { opacity: 0.9, scale: 1, rotate: 0, transition: { type: 'spring' as const, stiffness: 180, damping: 14 } },
}

// Reveals right-to-left, following the Persian reading direction.
const titleVariants = {
  enter: { clipPath: 'inset(0 0 0 100%)', y: 10 },
  center: { clipPath: 'inset(0 0 0 0%)', y: 0, transition: { duration: 0.8, ease: EASE } },
}

const fadeUpVariants = {
  enter: { opacity: 0, y: 14 },
  center: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
}

const ruleVariants = {
  enter: { scaleX: 0 },
  center: { scaleX: 1, transition: { duration: 0.9, ease: EASE, delay: 0.15 } },
}

const panelVariants = {
  enter: { opacity: 0, y: 30, scale: 0.96, rotateX: 8 },
  center: { opacity: 1, y: 0, scale: 1, rotateX: 0, transition: { duration: 0.7, ease: EASE, delay: 0.3 } },
}

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0)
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
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return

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
  const accentStyle = ACCENT_STYLES[slide.accent]
  const { stageRef, contentRef, fit } = useFitToScreen()

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative h-dvh w-full overflow-hidden bg-[#080B12] flex flex-col select-none">
      {/* Blueprint grid drifts slowly; two act-colored glows wander behind the content */}
      <div className="pointer-events-none fixed inset-0 deck-grid" />
      <motion.div
        className="pointer-events-none fixed -top-[20%] -right-[10%] w-[60vw] h-[60vw] rounded-full blur-[120px]"
        animate={{ backgroundColor: `${accentStyle.hex}26`, x: [0, -80, 0], y: [0, 60, 0] }}
        transition={{ backgroundColor: { duration: 1.2 }, x: { duration: 22, repeat: Infinity, ease: 'easeInOut' }, y: { duration: 18, repeat: Infinity, ease: 'easeInOut' } }}
      />
      <motion.div
        className="pointer-events-none fixed -bottom-[30%] -left-[15%] w-[50vw] h-[50vw] rounded-full blur-[140px]"
        animate={{ backgroundColor: `${accentStyle.hex}14`, x: [0, 90, 0], y: [0, -50, 0] }}
        transition={{ backgroundColor: { duration: 1.2 }, x: { duration: 26, repeat: Infinity, ease: 'easeInOut' }, y: { duration: 20, repeat: Infinity, ease: 'easeInOut' } }}
      />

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
          style={fit ? { width: DESIGN_W * fit.s, height: fit.h * fit.s } : { width: '100%', maxWidth: '80rem' }}
        >
        <div
          className="flex items-center"
          style={
            fit
              ? { position: 'absolute', top: 0, left: 0, width: DESIGN_W, height: fit.h, transform: `scale(${fit.s})`, transformOrigin: '0 0' }
              : undefined
          }
        >
        <div ref={contentRef} className="w-full">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.section
              key={slide.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="space-y-5 sm:space-y-6"
            >
              {/* Header: outlined slide number anchors the eye, title carries the message */}
              <div className="relative flex items-start gap-4 sm:gap-6 pb-5">
                <motion.span
                  aria-hidden
                  variants={numeralVariants}
                  className="slide-numeral hidden sm:block shrink-0 text-[4.25rem] lg:text-[5rem] font-black leading-[0.9] tabular-nums"
                  style={{ WebkitTextStrokeColor: accentStyle.hex, textShadow: `0 0 28px ${accentStyle.hex}55` }}
                >
                  {toPersianDigits(String(currentIndex + 1).padStart(2, '0'))}
                </motion.span>
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <motion.h1
                      variants={titleVariants}
                      className="text-2xl sm:text-[1.9rem] lg:text-[2.2rem] font-black text-white leading-[1.35]"
                    >
                      {renderBidiText(slide.title)}
                    </motion.h1>
                    <motion.span
                      variants={fadeUpVariants}
                      className={`badge-shimmer hidden sm:inline-flex items-center mt-2 px-3 py-1 rounded-full text-[12px] font-code font-medium border ${accentStyle.bgSoft} ${accentStyle.border} ${accentStyle.badge} shrink-0`}
                    >
                      {slide.badge}
                    </motion.span>
                  </div>
                  <motion.p
                    variants={fadeUpVariants}
                    className="text-sm sm:text-[15px] lg:text-[16px] text-slate-300/90 leading-[1.75] max-w-4xl"
                  >
                    {renderBidiText(slide.subtitle)}
                  </motion.p>
                </div>
                {/* Divider draws in from the right in the act color */}
                <div className="absolute bottom-0 inset-x-0 h-px bg-white/[0.08]" />
                <motion.div
                  variants={ruleVariants}
                  className="absolute bottom-0 inset-x-0 h-px origin-right"
                  style={{ background: `linear-gradient(to left, ${accentStyle.hex}, ${accentStyle.hex}00 70%)` }}
                />
              </div>

              {/* Balanced Two-Column Layout with Synchronized Height */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-stretch">
                <div className="lg:col-span-7 flex flex-col justify-center">
                  <SlideBullets
                    bullets={slide.bullets}
                    accent={slide.accent}
                    compact={slide.bullets.length >= 4}
                  />
                </div>
                <motion.div
                  variants={panelVariants}
                  className="lg:col-span-5 flex flex-col"
                  style={{ transformPerspective: 1200 }}
                >
                  <SlideVisualRenderer
                    visualType={slide.visualType}
                    onOpenQA={() => setIsQAOpen(true)}
                  />
                </motion.div>
              </div>
            </motion.section>
          </AnimatePresence>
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
    </MotionConfig>
  )
}
