import { useRef } from 'react'
import { useEscapeKey } from '../../hooks/useEscapeKey'
import { useOutsideClick } from '../../hooks/useOutsideClick'

/**
 * Floating surface that closes on an outside press or Escape (copy-hours
 * popover, "⋯" menu). Give the opening button aria-expanded so it toggles.
 */
export default function Popover({ onClose, className = '', children, ...props }) {
  const ref = useRef(null)
  useOutsideClick(ref, onClose)
  useEscapeKey(onClose)
  return (
    <div ref={ref} className={`absolute z-20 ${className}`} {...props}>
      {children}
    </div>
  )
}
