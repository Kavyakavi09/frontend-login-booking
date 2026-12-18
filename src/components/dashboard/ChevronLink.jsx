import Icon from '../Icon'

/** Text action with a trailing caret: "View details ›", "Past calls ›", "View all ›". */
export default function ChevronLink({ as: Tag = 'button', className = 'text-[13px] leading-[16.9px] font-medium text-text-primary', children, ...props }) {
  return (
    <Tag
      {...(Tag === 'button' ? { type: 'button' } : {})}
      className={`flex shrink-0 cursor-pointer items-center gap-1 hover:text-ink-strong ${className}`}
      {...props}
    >
      {children}
      <Icon name="CaretRight" size={12} />
    </Tag>
  )
}
