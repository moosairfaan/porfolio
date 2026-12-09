import { useEffect, useRef, useState } from 'react'
import { LINKS } from '../data/site'
import { CREATOR } from '../data/media'
import Hero from './Hero'

const INITIAL = CREATOR.find((item) => item.featured)?.id ?? CREATOR[0].id

function pad(value) {
  return String(value).padStart(2, '0')
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function Selected() {
  const [activeId, setActiveId] = useState(INITIAL)
  const [playing, setPlaying] = useState(false)
  const closeRef = useRef(null)
  const playRef = useRef(null)
  const playerRef = useRef(null)
  const restorePlayFocus = useRef(false)

  const index = Math.max(
    0,
    CREATOR.findIndex((item) => item.id === activeId),
  )
  const item = CREATOR[index]
  const wide = item.width / item.height >= 1.2
  const verb = item.kind === 'Post' ? 'View' : 'Play'
  const openLabel = item.kind === 'YouTube' ? 'Open on YouTube' : 'Open on Instagram'

  useEffect(() => {
    if (playing) {
      closeRef.current?.focus()
      playerRef.current?.scrollIntoView({
        block: 'start',
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      })
      return
    }
    if (restorePlayFocus.current) {
      restorePlayFocus.current = false
      playRef.current?.focus()
    }
  }, [playing])

  useEffect(() => {
    if (!playing) return undefined
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      restorePlayFocus.current = true
      setPlaying(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [playing])

  const select = (id, fromPointer = false) => {
    setActiveId(id)
    setPlaying(false)
    if (!fromPointer || !window.matchMedia('(max-width: 899px)').matches) return
    requestAnimationFrame(() => {
      playerRef.current?.scrollIntoView({
        block: 'nearest',
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      })
    })
  }

  const play = () => setPlaying(true)

  const stop = () => {
    restorePlayFocus.current = true
    setPlaying(false)
  }

  const onListKeyDown = (event) => {
    const keys = ['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft', 'Home', 'End']
    if (!keys.includes(event.key)) return
    event.preventDefault()
    let next = index
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % CREATOR.length
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      next = (index - 1 + CREATOR.length) % CREATOR.length
    }
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = CREATOR.length - 1
    const id = CREATOR[next].id
    select(id)
    event.currentTarget.querySelector(`[data-id="${id}"]`)?.focus()
  }

  return (
    <section
      id="top"
      className="mx-auto max-w-site px-[var(--spacing-gutter)] pt-[max(5.25rem,calc(env(safe-area-inset-top)+4.25rem))] pb-[var(--spacing-section)]"
    >
      <div className="landing-grid">
        <Hero />

        <div className="stage-column">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 className="section-title" id="selected">
              Selected
            </h2>
            <p className="m-0 text-[0.95rem] text-muted">
              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link text-ink"
              >
                FinTech by Moosa
              </a>
              <span aria-hidden="true"> · </span>
              <a
                href={LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link text-ink"
              >
                moosa.diaries
              </a>
            </p>
          </div>

          <div className="stage-player" ref={playerRef}>
            <div
              className={playing ? 'stage-frame is-playing' : 'stage-frame'}
              data-ratio={wide ? 'wide' : 'tall'}
              onClick={(event) => {
                if (event.target.closest('button, a')) return
                if (!playing) play()
              }}
            >
              {playing ? (
                <>
                  <div className="player-chrome" onClick={(event) => event.stopPropagation()}>
                    <button ref={closeRef} type="button" className="chrome-btn" onClick={stop}>
                      Close
                    </button>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="chrome-btn"
                    >
                      {openLabel}
                    </a>
                  </div>
                  <iframe
                    key={item.embed}
                    className="stage-iframe"
                    src={item.embed}
                    title={item.title}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                </>
              ) : (
                CREATOR.map((entry) => (
                  <img
                    key={entry.id}
                    src={entry.image}
                    alt={entry.id === item.id ? entry.imageAlt : ''}
                    width={entry.width}
                    height={entry.height}
                    decoding="async"
                    draggable="false"
                    fetchPriority={entry.featured ? 'high' : 'auto'}
                    className={[
                      'stage-shot',
                      entry.width / entry.height >= 1.2 ? 'is-wide' : '',
                      entry.id === item.id ? 'is-active' : '',
                    ].join(' ')}
                    aria-hidden={entry.id === item.id ? undefined : true}
                  />
                ))
              )}
            </div>
          </div>

          <div className="mt-4">
            <p className="stage-kicker">
              {pad(index + 1)} / {pad(CREATOR.length)}
              <span aria-hidden="true"> · </span>
              {item.kind}
              <span aria-hidden="true"> · </span>
              {item.date}
            </p>
            <h3 className="stage-title" id="selected-title">
              {item.title}
            </h3>
            {playing ? null : (
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  ref={playRef}
                  type="button"
                  className="command"
                  aria-label={`${verb} ${item.title}`}
                  onClick={play}
                >
                  {verb}
                </button>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="command secondary"
                >
                  {openLabel}
                </a>
              </div>
            )}
          </div>
        </div>

        <div
          className="piece-index"
          role="radiogroup"
          aria-label="Published pieces"
          onKeyDown={onListKeyDown}
        >
          {CREATOR.map((entry, entryIndex) => {
            const selected = entry.id === item.id
            return (
              <button
                key={entry.id}
                type="button"
                role="radio"
                data-id={entry.id}
                aria-checked={selected}
                aria-controls="selected-title"
                tabIndex={selected ? 0 : -1}
                className="index-row"
                onClick={() => select(entry.id, true)}
              >
                <span className="index-num">{pad(entryIndex + 1)}</span>
                <span>
                  <span className="index-title">{entry.title}</span>
                  <span className="index-meta">
                    {entry.kind} · {entry.date}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
