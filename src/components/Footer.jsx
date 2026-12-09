import { LINKS } from '../data/site'

const footerLinks = [
  { label: 'GitHub', href: LINKS.github, external: true },
  { label: 'LinkedIn', href: LINKS.linkedin, external: true },
  { label: 'Email', href: `mailto:${LINKS.email}` },
  { label: 'Resume', href: LINKS.resume, external: true },
  { label: 'Instagram', href: LINKS.instagram, external: true },
  { label: 'YouTube', href: LINKS.youtube, external: true },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      id="contact"
      className="mx-auto max-w-site border-t border-line px-[var(--spacing-gutter)] pt-[var(--spacing-section)] pb-12"
    >
      <h2 className="section-title">Contact</h2>
      <a href={`mailto:${LINKS.email}`} className="mt-4 inline-flex min-h-11 items-center text-link">
        {LINKS.email}
      </a>

      <ul className="mt-2 flex list-none flex-wrap gap-x-5 p-0">
        {footerLinks.map((link) => (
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

      <p className="mt-8 mb-0 text-[0.9rem] text-muted">© {year} Moosa Irfaan</p>
    </footer>
  )
}
