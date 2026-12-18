import Icon from '../Icon'

/** Small grey select (Booking rules). A native <select> keeps keyboard and screen-reader support. */
export default function PillSelect({ value, onChange, options, label, className = '' }) {
  return (
    <span className={`relative inline-flex items-center rounded-[8px] bg-chip ${className}`}>
      <select
        value={value}
        aria-label={label}
        onChange={(e) => onChange(e.target.value)}
        className="cursor-pointer appearance-none bg-transparent py-[7px] pr-[27px] pl-2.5 text-[13px] leading-[16.9px] font-medium text-ink-strong outline-none"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <Icon name="CaretDown" size={11} className="pointer-events-none absolute right-2.5 text-text-secondary" />
    </span>
  )
}
