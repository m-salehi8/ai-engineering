import type { PilotChecklist } from './SlidePage'
import type { CSSProperties } from 'react'
import {
  ArrowDownLeft, ArrowUpLeft, CalendarCheck, ChartNoAxesCombined, Check, CircleStop,
  ClipboardList, CodeXml, Database, DatabaseZap, FileCheck2, FileDown, FileText,
  Fingerprint, Flag, LockKeyhole, GitBranch, GitPullRequest, Headphones, Layers3,
  ScanEye, ShieldCheck, UserRound, UsersRound, Waypoints,
  type LucideIcon,
} from 'lucide-react'
import type { Exhibit, SlideData } from '../types/slides'
import { renderBidiText } from '../utils/formatText'

type RecordExhibit = Extract<Exhibit, { kind: 'record' }>
type MetricExhibit = Extract<Exhibit, { kind: 'metric' }>
const fa = (value: number) => value.toLocaleString('fa-IR')
const stepStyle = (i: number) => ({ '--step': i } as CSSProperties)
const diagrams: Record<RecordExhibit['scene'], LucideIcon[]> = {
  invoice: [FileDown, Fingerprint, ShieldCheck],
  incident: [DatabaseZap, Database, ShieldCheck],
  ownership: [Headphones, FileCheck2, ChartNoAxesCombined],
  scenarios: [ChartNoAxesCombined, GitPullRequest],
  pipeline: [ClipboardList, CodeXml, ScanEye],
  decision: [Check, GitBranch, CircleStop],
  pilot: [Flag, UsersRound, CalendarCheck],
}

function RecordFigure({ exhibit, checklist }: { exhibit: RecordExhibit; checklist?: PilotChecklist }) {
  const icons = diagrams[exhibit.scene]
  return (
    <div className={`field-record record-${exhibit.scene}`}>
      <h2>{renderBidiText(exhibit.label)}</h2>
      {exhibit.scene === 'pilot' && <div className="pilot-calendar" aria-label="دوره آزمایش دو هفته">
        <div>{Array.from({ length: 14 }, (_, day) => <i key={day} style={stepStyle(day)} />)}</div>
        <small><span>شروع پایلوت</span><span>مرور در پایان دو هفته</span></small>
      </div>}
      {exhibit.scene === 'invoice' && (
        <div className="access-diagram" role="img" aria-label="کاربر از مسیر بررسی هویت به فاکتور خودش دسترسی پیدا می‌کند">
          <span><UserRound /></span><i /><span className="access-gate"><Fingerprint /></span><i /><span><FileText /></span>
        </div>
      )}
      {exhibit.scene === 'incident' && (
        <div className="database-map" aria-label="پس از اصلاح، محیط توسعه و تولید پایگاه‌های جدا دارند">
          <span><Database />پایگاه توسعه</span>
          <i aria-hidden="true"><LockKeyhole /></i>
          <span><Database />پایگاه تولید</span>
        </div>
      )}
      {exhibit.scene === 'pilot' && checklist ? (
        <div className="pilot-checklist">
          {exhibit.rows.map(({ title, detail }) => (
            <label key={title}>
              <input type="checkbox" checked={checklist.checked.includes(title)} onChange={() => checklist.toggle(title)} />
              <span><strong>{title}</strong><br />{detail}</span>
            </label>
          ))}
        </div>
      ) : <dl className="flow-list">
        {exhibit.rows.map(({ title, detail }, i) => {
          const Icon = icons[i]
          return <div className="flow-step" key={title} style={stepStyle(i)}>
            <span className="node-icon" aria-hidden="true"><Icon /></span>
            <div><dt>{renderBidiText(title)}</dt><dd>{renderBidiText(detail)}</dd></div>
          </div>
        })}
      </dl>}
    </div>
  )
}

function IndexBars({ baseline, observed, change }: { baseline: string; observed: string; change: number }) {
  const level = 100 + change
  const max = Math.max(100, level)
  return <div className="index-chart">
    <small>شاخص نسبی با مبنای ۱۰۰</small>
    {[{ label: baseline, value: 100 }, { label: observed, value: level }].map(({ label, value }, i) =>
      <div className="index-row" key={label} style={stepStyle(i)}>
        <div className="bar-label"><span>{renderBidiText(label)}</span><b>{fa(value)}</b></div>
        <div className="bar-track"><i style={{ width: `${100 * value / max}%` }} /></div>
      </div>
    )}
  </div>
}

function MetricFigure({ exhibit }: { exhibit: MetricExhibit }) {
  const { plot } = exhibit
  return <div className={`metric-body metric-${plot.kind}`}>
    <div className="metric-headline">
      <strong className="metric-value">{exhibit.value}</strong>
      {plot.kind === 'index' && <span className="trend-icon" aria-hidden="true">{plot.change > 0 ? <ArrowUpLeft /> : <ArrowDownLeft />}</span>}
      {plot.kind === 'share' && <div className="dot-matrix" aria-hidden="true">
        {Array.from({ length: 100 }, (_, i) => <i key={i} className={i < plot.percent ? 'lit' : ''} style={stepStyle(Math.floor(i / 10))} />)}
      </div>}
      {plot.kind === 'estimate' && <div className="review-symbol" aria-hidden="true"><GitPullRequest /><i /><ScanEye /></div>}
    </div>
    <p>{renderBidiText(exhibit.label)}</p>
    {plot.kind === 'range' && <div className="range-chart">
      <div className="range-track"><i style={{ width: plot.upper + '%' }} /></div>
      <div className="range-labels"><span>۰٪</span><span>۱۰۰٪</span></div>
    </div>}
    {plot.kind === 'index' && <IndexBars {...plot} />}
  </div>
}

export function SlideVisualRenderer({ slide, checklist }: { slide: SlideData; checklist?: PilotChecklist }) {
  const exhibit = slide.exhibit
  const Icon = exhibit.kind === 'record' ? Waypoints : exhibit.kind === 'pair' ? Layers3 : ChartNoAxesCombined
  return (
    <figure className={`exhibit exhibit--${exhibit.kind}`}>
      <div className="exhibit-heading"><Icon aria-hidden="true" />{renderBidiText(slide.evidence)}</div>
      {exhibit.kind === 'metric' && <MetricFigure exhibit={exhibit} />}
      {exhibit.kind === 'pair' && (
        <div className="trial-panels">
          {exhibit.items.map(({ change, label, study, sample }, i) => <section className="trial-panel" key={study} style={stepStyle(i)}>
            <div className="trial-study"><span>{renderBidiText(study)}</span>{change < 0 ? <ArrowDownLeft /> : <ArrowUpLeft />}</div>
            <strong className="trial-value">{fa(Math.abs(change))}٪</strong>
            <p>{renderBidiText(label)}</p>
            <div className="time-index">
              <div><span>بدون دستیار</span><i><em style={{ width: `${10000 / 120}%` }} /></i><b>{fa(100)}</b></div>
              <div><span>با دستیار</span><i><em style={{ width: `${(100 + change) / 120 * 100}%` }} /></i><b>{fa(100 + change)}</b></div>
            </div>
            <small>{sample}</small>
          </section>)}
        </div>
      )}
      {exhibit.kind === 'bars' && (
        <div className="bar-chart">
          {exhibit.items.map(({ label, percent }, i) => (
            <div className="bar-row" key={label} style={stepStyle(i)}>
              <div className="bar-label"><bdi>{label}</bdi><b>{fa(percent)}٪</b></div>
              <div className="bar-track" aria-hidden="true"><i style={{ width: `${percent}%` }} /></div>
            </div>
          ))}
        </div>
      )}
      {exhibit.kind === 'record' && <RecordFigure exhibit={exhibit} checklist={checklist} />}
      <figcaption>{renderBidiText(slide.caption)}</figcaption>
    </figure>
  )
}
