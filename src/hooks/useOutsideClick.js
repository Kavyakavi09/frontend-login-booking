import { useEffect, useRef } from 'react'

/**
 * Calls `onOutside` on a pointer press outside `ref` (popovers, menus,
 * dropdowns). Presses on the trigger that opened it (the element with
 * aria-expanded="true") are ignored so the trigger itself can toggle.
 */
export function useOutsideClick(ref, onOutside, enabled = true) {
  const handler = useRef(onOutside)
  useEffect(() => {
    handler.current = onOutside
  })

  useEffect(() => {
    if (!enabled) return
    const onPointerDown = (e) => {
      if (ref.current?.contains(e.target)) return
      if (e.target.closest?.('[aria-expanded="true"]')) return
      handler.current(e)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [ref, enabled])
}
