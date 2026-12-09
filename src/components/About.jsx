import { ABOUT, OFF_CLOCK } from '../data/site'
import Section from './Section'

function offClockLine(items) {
  return items
    .map((item) => (item.id === 'reading' ? `${item.title} — ${item.note}` : item.title))
    .join('. ')
}

export default function About() {
  return (
    <Section id="about">
      <h2 className="section-title">About</h2>
      <p className="mt-4 mb-0 max-w-[40rem] text-[1.05rem] leading-[1.65]">{ABOUT.lead}</p>

      <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-line pt-6 sm:grid-cols-2">
        {ABOUT.cells.map((cell) => (
          <div key={cell.label}>
            <dt className="text-[0.92rem] text-muted">{cell.label}</dt>
            <dd className="mt-1 mb-0 leading-[1.55]">{cell.value}</dd>
          </div>
        ))}
        <div>
          <dt className="text-[0.92rem] text-muted">Off the clock</dt>
          <dd className="mt-1 mb-0 leading-[1.55]">{offClockLine(OFF_CLOCK)}</dd>
        </div>
      </dl>
    </Section>
  )
}
