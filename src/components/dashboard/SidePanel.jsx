import { useEffect, useRef } from 'react'
import { useEscapeKey } from '../../hooks/useEscapeKey'

/** 500px right-hand drawer over the light scrim (Figma "Panel / …"). */
export default function SidePanel({ label, onClose, children }) {
  const panel = useRef(null)
  useEscapeKey(onClose)

  useEffect(() => {
    const opener = document.activeElement
    panel.current?.focus()
    return () => opener?.focus?.()
  }, [])

  return (
    <div className="fixed inset-0 z-50 bg-scrim-light" onPointerDown={onClose}>
      <aside
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute top-0 right-0 flex h-full w-[500px] flex-col gap-5 rounded-l-[16px] bg-white p-7 shadow-panel outline-none"
      >
        {children}
      </aside>
    </div>
  )
}
