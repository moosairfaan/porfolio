import { EXPERIENCE } from '../data/site'
import Section from './Section'

export default function Experience() {
  return (
    <Section id="experience">
      <h2 className="section-title">Experience</h2>

      <div className="mt-8">
        {EXPERIENCE.map((item) => (
          <article
            key={`${item.company}-${item.period}`}
            className="catalog-row grid grid-cols-1 gap-3 py-7 md:grid-cols-[12.5rem_minmax(0,1fr)] md:gap-12"
          >
            <p className="m-0 font-mono text-[0.78rem] leading-relaxed tracking-[0.02em] text-muted">
              {item.period}
              <span className="mt-1 block font-sans text-[0.95rem] tracking-normal">
                {item.place}
              </span>
            </p>
            <div>
              <h3 className="m-0 text-[1.12rem] font-medium tracking-[-0.02em]">{item.role}</h3>
              <p className="mt-1 mb-0">{item.company}</p>
              <div className="mt-3 space-y-3">
                {item.points.map((point) => (
                  <p key={point} className="m-0 max-w-[42rem] leading-[1.6] text-muted">
                    {point}
                  </p>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
