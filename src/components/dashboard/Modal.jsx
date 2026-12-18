import { useEffect, useRef } from 'react'
import { useEscapeKey } from '../../hooks/useEscapeKey'

/**
 * Centered dialog over the dark scrim (Figma "Modal / …", 18px radius).
 * Closes on Escape or a press on the scrim; moves focus into the dialog
 * and gives it back to the opener when it closes.
 */
export default function Modal({ width = 440, label, onClose, className = '', children }) {
  const dialog = useRef(null)
  useEscapeKey(onClose)

  useEffect(() => {
    const opener = document.activeElement
    dialog.current?.focus()
    return () => opener?.focus?.()
  }, [])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-scrim" onPointerDown={onClose}>
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        onPointerDown={(e) => e.stopPropagation()}
        className={`max-h-[calc(100vh-40px)] overflow-y-auto rounded-[18px] bg-white shadow-dialog outline-none ${className}`}
        style={{ width }}
      >
        {children}
      </div>
    </div>
  )
}
