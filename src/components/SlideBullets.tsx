import { renderBidiText } from '../utils/formatText'
import type { Point } from '../types/slides'

export function SlideBullets({ points }: { points: Point[] }) {
  return (
    <dl className="slide-points">
      {points.map(({ title, detail }) => (
        <div key={title}><dt>{renderBidiText(title)}</dt><dd>{renderBidiText(detail)}</dd></div>
      ))}
    </dl>
  )
}
