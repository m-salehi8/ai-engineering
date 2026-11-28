import { useRef } from 'react'
import { ArrowLeft, ArrowUpLeft, BookOpen, X } from 'lucide-react'
import type { SlideData } from '../types/slides'
import { renderBidiText } from '../utils/formatText'
import { SlideBullets } from './SlideBullets'
import { SlideVisualRenderer } from './SlideVisualRenderer'
import loopArt from '../assets/art/feedback-loop.webp?inline'

export interface PilotChecklist {
  checked: string[]
  toggle: (title: string) => void
}

function Sources({ slide }: { slide: SlideData }) {
  return <div className="reference-list">{slide.sources.map(source =>
    <a key={source.url} href={source.url} target="_blank" rel="noreferrer">
      {renderBidiText(source.label)} <ArrowUpLeft size={13} />
    </a>
  )}</div>
}

export function SlidePage({ slide, onOpenQA, checklist }: { slide: SlideData; onOpenQA?: () => void; checklist?: PilotChecklist }) {
  const details = useRef<HTMLDialogElement>(null)
  const { exhibit } = slide
  const scene = exhibit.kind === 'record' ? exhibit.scene : exhibit.kind
  const isCover = scene === 'invoice'
  const isSpread = ['ownership', 'pipeline', 'pair'].includes(scene)
  const focus = slide.points[slide.focusPoint ?? 0]
  return (
    <section className={`slide-page editorial scene-${scene} ${isSpread ? 'wide-spread' : ''}`} aria-label={slide.title}>
      <div className="editorial-copy">
        <div className="section-slug"><span aria-hidden="true" /><bdi lang="en" dir="ltr">{slide.topic}</bdi></div>
        <h1>{isCover ? <>مهندسی نرم‌افزار<br /><em>با هوش مصنوعی</em></> : renderBidiText(slide.title)}</h1>
        <p className="lead">{renderBidiText(slide.subtitle)}</p>
        {!isCover && !isSpread && <div className="focus-point"><strong>{renderBidiText(focus.title)}</strong><p>{renderBidiText(focus.detail)}</p></div>}
      </div>
      {isCover ? <figure className="cover-sculpture">
        <div className="sculpture-grid" aria-hidden="true" /><img src={loopArt} alt="" />
        <figcaption><span />از درخواست فاکتور تا تأیید انتشار</figcaption>
      </figure> : <SlideVisualRenderer slide={slide} checklist={checklist} />}
      <div className="editorial-foot">
        <p className="closing-line"><ArrowLeft aria-hidden="true" />{isCover ? renderBidiText(slide.points[slide.points.length - 1].detail) : renderBidiText(slide.takeaway)}</p>
        <div className="references-strip">
          {slide.sources[0] && <a className="main-citation" href={slide.sources[0].url} target="_blank" rel="noreferrer">{renderBidiText(slide.sources[0].label)} <ArrowUpLeft size={13} /></a>}
          {onOpenQA && <button type="button" className="detail-button" onClick={() => details.current?.showModal()}><BookOpen size={15} />شواهد و جزئیات</button>}
          {scene === 'pilot' && onOpenQA && <button type="button" className="qa-launch" onClick={onOpenQA}>ورود به پرسش و پاسخ ←</button>}
          {!onOpenQA && slide.sources.length > 1 && <Sources slide={{ ...slide, sources: slide.sources.slice(1) }} />}
        </div>
      </div>
      {onOpenQA && <dialog ref={details} className="evidence-dialog" aria-label="شواهد و جزئیات" onClick={event => { if (event.target === details.current) details.current?.close() }}>
        <div className="evidence-inner">
          <button type="button" aria-label="بستن جزئیات" onClick={() => details.current?.close()}><X size={20} /></button>
          <h2>{renderBidiText(slide.title)}</h2>
          <p className="detail-intro">{renderBidiText(slide.subtitle)}</p>
          {isCover && exhibit.kind === 'record' && <SlideBullets points={exhibit.rows} />}
          <SlideBullets points={slide.points} />
          <Sources slide={slide} />
        </div>
      </dialog>}
    </section>
  )
}
