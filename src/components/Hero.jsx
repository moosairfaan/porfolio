import { HERO, LINKS } from '../data/site'

const LINKS_ROW = [
  { label: 'GitHub', href: LINKS.github, external: true },
  { label: 'LinkedIn', href: LINKS.linkedin, external: true },
  { label: 'Email', href: `mailto:${LINKS.email}` },
]

export default function Hero() {
  return (
    <header className="landing-id">
      <h1 className="m-0 text-[clamp(2rem,3.4vw,2.6rem)] font-medium leading-none tracking-[-0.03em]">
        {HERO.name}
      </h1>
      <p className="mt-2 mb-0 text-[0.98rem] text-muted">Software engineer · New York</p>
      <p className="mt-3 mb-0 max-w-[36rem] text-[1.02rem] leading-[1.55]">{HERO.description}</p>
      <ul className="mt-3 mb-0 flex list-none flex-wrap gap-x-5 p-0">
        {LINKS_ROW.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="inline-flex min-h-11 items-center text-link"
              {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  )
}
