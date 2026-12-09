import { TECH } from '../data/site'
import Section from './Section'

export default function Tech() {
  return (
    <Section id="tech">
      <h2 className="section-title">Skills</h2>

      <div className="mt-8 grid grid-cols-1 gap-6 border-t border-line pt-6 sm:grid-cols-2">
        {TECH.map((group) => (
          <div key={group.label}>
            <h3 className="m-0 text-[0.92rem] font-medium">{group.label}</h3>
            <p className="mt-2 mb-0 leading-relaxed text-muted">{group.items.join(' · ')}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
