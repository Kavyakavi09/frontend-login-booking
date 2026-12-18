const SIZES = {
  md: { stack: 'gap-1.5', title: 'text-2xl leading-[31.2px]' },
  lg: { stack: 'gap-1', title: 'text-[28px] leading-[36.4px]' },
}

/** Page title + description, with optional actions on the right (Bookings frames). */
export default function PageHeader({ title, description, size = 'md', children }) {
  const s = SIZES[size]
  return (
    <header className="flex items-center gap-3">
      <div className={`flex flex-1 flex-col ${s.stack}`}>
        <h1 className={`font-semibold text-ink-strong ${s.title}`}>{title}</h1>
        <p className="text-sm leading-[18.2px] text-text-secondary">{description}</p>
      </div>
      {children}
    </header>
  )
}
