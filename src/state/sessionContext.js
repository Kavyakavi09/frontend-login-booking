import { createContext, useContext } from 'react'

export const SessionContext = createContext(null)

/** { session, update(patch) } — shared demo state across the auth and dashboard flows. */
export function useSession() {
  const ctx = useContext(SessionContext)
  if (!ctx) throw new Error('useSession must be used inside <SessionProvider>')
  return ctx
}
