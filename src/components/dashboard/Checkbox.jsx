import Icon from '../Icon'

/**
 * Figma checkbox: 20px (day rows) or 18px (popovers, modals).
 * `muted` is the greyed, ticked state for days that already have the same hours.
 */
export default function Checkbox({ checked, onChange, size = 20, disabled, muted, label }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`flex shrink-0 cursor-pointer items-center justify-center rounded-[5px] disabled:cursor-default ${
        muted
          ? 'border border-border-control bg-surface-muted text-text-secondary'
          : checked
            ? 'bg-ink-strong text-white'
            : 'border-[1.5px] border-border-control bg-white'
      }`}
      style={{ width: size, height: size }}
    >
      {(checked || muted) && <Icon name="Check" size={size === 20 ? 13 : 12} />}
    </button>
  )
}
