import { useCallback, useEffect, useState } from 'react'

/**
 * A value that clears itself after `ms` (toasts, "Copied" labels).
 * Returns [value, show(value), clear()].
 */
export function useTimedValue(ms) {
  const [value, setValue] = useState(null)

  useEffect(() => {
    if (value === null) return
    const t = setTimeout(() => setValue(null), ms)
    return () => clearTimeout(t)
  }, [value, ms])

  const clear = useCallback(() => setValue(null), [])
  return [value, setValue, clear]
}
