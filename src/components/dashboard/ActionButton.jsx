/**
 * Dashboard button — Figma "Button / …" in the Bookings frames.
 * Filled buttons are 33px (sm) / 40px (md); outlined ones are 2px taller
 * because Figma draws the 1px stroke outside, so height follows the variant.
 * Pass `as={Link}` (plus `to`) to render a router link with the same look.
 */
const HEIGHT = {
  sm: { filled: 'h-[33px]', outlined: 'h-[35px]' },
  md: { filled: 'h-10', outlined: 'h-[42px]' },
}
const TEXT = {
  sm: 'px-3.5 text-[13px] leading-[16.9px]',
  md: 'px-[18px] text-sm leading-[18.2px]',
}
const VARIANT = {
  primary: 'bg-ink-strong text-white hover:bg-ink-hover',
  secondary: 'border border-border-default bg-white text-ink-strong hover:bg-action-secondary',
  danger: 'bg-danger-strong text-white hover:bg-danger-hover',
  'danger-outline': 'border border-danger-strong bg-white text-danger-strong hover:bg-danger-tint',
  /** White button on the dark "Next call" card. */
  'on-dark': 'bg-white text-ink-strong hover:bg-surface-base',
}
const DISABLED = {
  default: 'cursor-not-allowed bg-disabled-surface text-text-placeholder',
  'on-dark': 'cursor-default bg-surface-dark-raised text-on-dark',
}
const LOADING = 'cursor-wait bg-surface-dark-raised text-white'
const OUTLINED = new Set(['secondary', 'danger-outline'])

export default function ActionButton({
  as: Tag = 'button',
  variant = 'secondary',
  size = 'md',
  disabled = false,
  loading = false,
  className = '',
  children,
  ...props
}) {
  const inactive = disabled || loading
  const look = loading ? LOADING : disabled ? (DISABLED[variant] ?? DISABLED.default) : VARIANT[variant]
  const outlined = OUTLINED.has(variant) && !inactive
  const stateProps =
    Tag === 'button'
      ? { type: 'button', disabled: inactive, 'aria-busy': loading || undefined }
      : { 'aria-disabled': inactive || undefined }
  return (
    <Tag
      {...stateProps}
      className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[10px] font-semibold whitespace-nowrap transition-colors ${
        HEIGHT[size][outlined ? 'outlined' : 'filled']
      } ${TEXT[size]} ${look} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
