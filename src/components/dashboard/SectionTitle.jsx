/** Card heading + helper line ("Unavailable days", "Booking rules"…). */
export default function SectionTitle({ title, children, size = 'sm' }) {
  return (
    <>
      <h2 className={`font-semibold text-ink-strong ${size === 'md' ? 'text-base leading-[20.8px]' : 'text-[15px] leading-[19.5px]'}`}>{title}</h2>
      {children && <p className={`text-text-secondary ${size === 'md' ? 'text-[13px] leading-[18px]' : 'text-xs leading-[15.6px]'}`}>{children}</p>}
    </>
  )
}
