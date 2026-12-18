import { useEffect, useRef } from 'react'

/** Calls `onEscape` when Escape is pressed (dialogs, side panels). */
export function useEscapeKey(onEscape, enabled = true) {
  const handler = useRef(onEscape)
  useEffect(() => {
    handler.current = onEscape
  })

  useEffect(() => {
    if (!enabled) return
    const onKey = (e) => e.key === 'Escape' && handler.current?.(e)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [enabled])
}
