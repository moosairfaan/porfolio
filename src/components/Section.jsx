export default function Section({
  id,
  as: Tag = 'section',
  className = '',
  compact = false,
  children,
  ...props
}) {
  return (
    <Tag
      id={id}
      className={[
        'mx-auto max-w-site border-t border-line px-[var(--spacing-gutter)]',
        compact
          ? 'pt-8 pb-[var(--spacing-section)]'
          : 'py-[var(--spacing-section)]',
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </Tag>
  )
}
