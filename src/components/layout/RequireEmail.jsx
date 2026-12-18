import { Navigate, Outlet } from 'react-router-dom'
import { useSession } from '../../state/sessionContext'

/** Route guard for the email steps (3b, 3c, reset): without an email, go back to 3a. */
export default function RequireEmail() {
  const { session } = useSession()
  return session.email ? <Outlet /> : <Navigate to="/auth" replace />
}
