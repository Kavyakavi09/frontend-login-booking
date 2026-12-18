import { useCallback, useMemo, useState } from 'react'
import { SessionContext } from './sessionContext'

const INITIAL_SESSION = {
  email: '',
  phone: '',
  isExisting: false,
  firstName: '',
  lastName: '',
  username: '',
  photo: null,
  siteColor: null,
  siteFont: null,
  availability: null,
  availabilitySaved: false,
}

export default function SessionProvider({ children }) {
  const [session, setSession] = useState(INITIAL_SESSION)
  const update = useCallback((patch) => setSession((s) => ({ ...s, ...patch })), [])
  const value = useMemo(() => ({ session, update }), [session, update])
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}
