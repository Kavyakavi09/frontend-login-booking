/** Bordered card used across the Bookings screens (1px #e2e0e6, 14px radius). */
export default function Card({ as: Tag = 'section', className = '', children, ...props }) {
  return (
    <Tag className={`rounded-[14px] border border-border-default ${className}`} {...props}>
      {children}
    </Tag>
  )
}
