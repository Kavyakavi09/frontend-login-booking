import Icon from '../Icon'

const TONES = {
  neutral: 'bg-chip text-text-primary',
  white: 'bg-white text-text-primary',
  warning: 'bg-warning-bg text-warning',
  success: 'bg-success-bg text-success',
  live: 'bg-live-bg text-live',
  dark: 'bg-surface-dark-raised text-on-dark',
}
const SIZES = {
  sm: 'h-[22px] px-2.5 text-[11px] leading-[14.3px]',
  md: 'h-7 px-2.5 text-xs leading-[15.6px]',
}

/** Rounded pill label: call type, "Respond in 22h", "Starts in 8 min", "Optional"… */
export default function Chip({ tone = 'neutral', size = 'sm', icon, iconSize, dot, className = '', children }) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full font-medium whitespace-nowrap ${TONES[tone]} ${SIZES[size]} ${className}`}>
      {dot && <span className="size-1.5 rounded-full bg-danger-strong" />}
      {icon && <Icon name={icon} size={iconSize ?? (size === 'sm' ? 11 : 12)} />}
      {children}
    </span>
  )
}
