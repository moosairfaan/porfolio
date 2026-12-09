import { useEffect, useState } from 'react'
import { NAV, LINKS } from '../data/site'

export default function Nav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [open])

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[68px] max-w-site items-center justify-between px-[var(--spacing-gutter)]"
      >
        <a href="#top" className="text-[1rem] font-medium tracking-[-0.02em]">
          Moosa Irfaan
        </a>

        <ul className="m-0 hidden list-none items-center gap-6 p-0 md:flex">
          {NAV.map((item) => (
            <li key={item.label}>
              <a href={item.href} className="text-[0.95rem] text-muted hover:text-ink">
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={LINKS.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[0.95rem]"
            >
              Resume
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="min-h-11 px-1 text-[0.95rem] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>

      {open ? (
        <div
          id="mobile-nav"
          className="fixed inset-x-0 top-[68px] bottom-0 z-50 overflow-y-auto border-t border-line bg-bg px-[var(--spacing-gutter)] py-4 md:hidden"
        >
          <ul className="m-0 list-none p-0">
            {NAV.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="flex min-h-11 items-center text-[1.05rem]"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={LINKS.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center"
                onClick={() => setOpen(false)}
              >
                Resume
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  )
}
