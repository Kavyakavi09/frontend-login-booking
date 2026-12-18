/** The "✕" dismiss control used on modals, panels, notifications and list items. */
export default function CloseButton({ onClick, label = 'Close', className = 'text-[15px] leading-[19.5px] text-text-secondary' }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className={`shrink-0 cursor-pointer hover:text-ink-strong ${className}`}>
      ✕
    </button>
  )
}
