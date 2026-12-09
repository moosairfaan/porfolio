import { useState } from 'react'
import { LANES, PROJECTS } from '../data/site'
import Project from './Project'
import Section from './Section'

export default function Work() {
  const [lane, setLane] = useState('all')
  const [openId, setOpenId] = useState(PROJECTS[0].name)

  const visible =
    lane === 'all' ? PROJECTS : PROJECTS.filter((project) => project.lane === lane)
  const selectedIndex = Math.max(
    0,
    visible.findIndex((project) => project.name === openId),
  )
  const selected = visible[selectedIndex]

  const selectLane = (id) => {
    const next = id === 'all' ? PROJECTS : PROJECTS.filter((project) => project.lane === id)
    setLane(id)
    setOpenId((current) =>
      next.some((project) => project.name === current) ? current : next[0].name,
    )
  }

  const onFilterKeyDown = (event) => {
    const index = LANES.findIndex((item) => item.id === lane)
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const direction = event.key === 'ArrowRight' ? 1 : -1
    const next = LANES[(index + direction + LANES.length) % LANES.length]
    selectLane(next.id)
    event.currentTarget.querySelector(`[data-lane="${next.id}"]`)?.focus()
  }

  const onListKeyDown = (event) => {
    if (event.target.getAttribute('role') !== 'radio') return
    const keys = ['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft', 'Home', 'End']
    if (!keys.includes(event.key)) return
    event.preventDefault()
    let next = selectedIndex
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      next = (selectedIndex + 1) % visible.length
    }
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      next = (selectedIndex - 1 + visible.length) % visible.length
    }
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = visible.length - 1
    const project = visible[next]
    setOpenId(project.name)
    event.currentTarget.querySelector(`[data-index="${project.index}"]`)?.focus()
  }

  return (
    <Section id="work">
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="section-title" id="work-title">
            Work
          </h2>
          <p className="lede">Models, tools, and open source.</p>
        </div>

        <div
          role="radiogroup"
          aria-label="Filter projects"
          className="flex flex-wrap gap-x-5"
          onKeyDown={onFilterKeyDown}
        >
          {LANES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="radio"
              data-lane={item.id}
              aria-checked={lane === item.id}
              tabIndex={lane === item.id ? 0 : -1}
              className="filter-option"
              onClick={() => selectLane(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="work-layout"
        role="radiogroup"
        aria-labelledby="work-title"
        onKeyDown={onListKeyDown}
        style={{ '--detail-row': selectedIndex + 2 }}
      >
        {visible.map((project, index) => (
          <Project
            key={project.name}
            project={project}
            selected={project.name === selected.name}
            tabIndex={project.name === selected.name ? 0 : -1}
            row={index > selectedIndex ? index + 2 : index + 1}
            onSelect={() => setOpenId(project.name)}
          />
        ))}

        <div className="work-detail" id="work-detail">
          <div key={selected.name} className="detail-swap">
            <p className="stage-kicker">
              {selected.index}
              <span aria-hidden="true"> · </span>
              {selected.laneLabel}
            </p>
            <h3 className="stage-title">{selected.name}</h3>
            <p className="mt-2 mb-0 text-muted">{selected.subtitle}</p>
            <p className="mt-4 mb-0 max-w-[40rem] leading-[1.6]">{selected.job}</p>
            <p className="mt-3 mb-0 max-w-[40rem] leading-[1.6] text-muted">{selected.build}</p>
            <p className="mt-4 mb-0 text-[0.92rem] leading-relaxed text-muted">
              {selected.tech.join(' · ')}
            </p>
            {selected.href ? (
              <a
                href={selected.href}
                target="_blank"
                rel="noopener noreferrer"
                className="command secondary mt-5"
              >
                {selected.cta}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </Section>
  )
}
