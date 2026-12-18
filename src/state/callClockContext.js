import { createContext, useContext } from 'react'

/** Phase of Kabir's 4:00 PM call: 'later' | 'soon' (join window open) | 'live'. */
export const CallClockContext = createContext({ phase: 'later' })
export const useCallClock = () => useContext(CallClockContext)
