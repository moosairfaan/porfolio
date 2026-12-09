import { EDUCATION } from '../data/site'
import Section from './Section'

export default function Education() {
  return (
    <Section id="education">
      <h2 className="section-title">Education</h2>

      <div className="mt-8">
        {EDUCATION.map((item) => (
          <article
            key={item.school}
            className="catalog-row grid grid-cols-1 gap-1 py-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.3fr)_auto] md:items-baseline md:gap-8"
          >
            <h3 className="m-0 text-[1.05rem] font-medium tracking-[-0.02em]">{item.school}</h3>
            <p className="m-0 text-muted">{item.degree}</p>
            <p className="m-0 font-mono text-[0.82rem] text-muted md:text-right">{item.detail}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
