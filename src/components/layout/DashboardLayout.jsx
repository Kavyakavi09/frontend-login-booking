import { useEffect, useState } from 'react'
import { Outlet, useNavigate, useSearchParams } from 'react-router-dom'
import { CallClockContext } from '../../state/callClockContext'
import CallNotification from './CallNotification'
import Sidebar from './Sidebar'

const PHASES = ['later', 'soon', 'live']
const SOON_AFTER_MS = 45000 // compressed "2h 15m"
const LIVE_AFTER_MS = 15000 // compressed "Remind me in 5 min"

/**
 * Shared dashboard shell: sidebar + routed page, plus the demo call clock for
 * Kabir's 4:00 PM call (C1 → C48 / C51 → C50 / C51b). The clock moves on by
 * itself; `?phase=soon|live` jumps straight to a state.
 */
export default function DashboardLayout() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const forced = PHASES.includes(params.get('phase')) ? params.get('phase') : null

  const [clock, setClock] = useState('later')
  const [notice, setNotice] = useState(forced && forced !== 'later' ? forced : null)
  const [reminded, setReminded] = useState(false)
  const phase = forced ?? clock

  useEffect(() => {
    if (forced || clock !== 'later') return
    const t = setTimeout(() => {
      setClock('soon')
      setNotice('soon')
    }, SOON_AFTER_MS)
    return () => clearTimeout(t)
  }, [forced, clock])

  useEffect(() => {
    if (forced || clock !== 'soon' || !reminded) return
    const t = setTimeout(() => {
      setClock('live')
      setNotice('live')
    }, LIVE_AFTER_MS)
    return () => clearTimeout(t)
  }, [forced, clock, reminded])

  return (
    <CallClockContext.Provider value={{ phase }}>
      <div className="flex min-h-full bg-white font-geist">
        <Sidebar />
        <main className="relative min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
      {notice && (
        <CallNotification
          phase={notice}
          onClose={() => setNotice(null)}
          onRemind={() => {
            setNotice(null)
            setReminded(true)
          }}
          onJoin={() => {
            setNotice(null)
            navigate('/bookings')
          }}
        />
      )}
    </CallClockContext.Provider>
  )
}
