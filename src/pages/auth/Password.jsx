import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthCard, AuthLayout } from '../../components/layout/AuthLayout'
import { BackButton, Button, EmailChip, FieldError, PasswordField, StepHeading } from '../../components/ui'
import { useSession } from '../../state/sessionContext'
import { DEMO_PASSWORD } from '../../state/demoAccount'

/** 3b — Continue with Email (Existing Account), incl. "Incorrect password" error. */
export default function Password() {
  const navigate = useNavigate()
  const { session } = useSession()
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)


  function handleSubmit(e) {
    e.preventDefault()
    if (!password) return
    if (password !== DEMO_PASSWORD) {
      setError(true)
      return
    }
    // Existing accounts skip Profile Completion + Website Builder (Figma dev note).
    navigate('/bookings')
  }

  return (
    <AuthLayout>
      <AuthCard as="form" onSubmit={handleSubmit} noValidate className="gap-6 p-12">
        <BackButton onClick={() => navigate('/auth')} />
        <EmailChip email={session.email} onEdit={() => navigate('/auth')} />
        <StepHeading title="Enter your password">Welcome back! Enter your password to continue.</StepHeading>

        <div className="relative flex w-full flex-col items-start gap-2">
          <PasswordField
            autoFocus
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            error={error}
            onChange={(e) => {
              setPassword(e.target.value)
              setError(false)
            }}
          />
          {error && <FieldError>Incorrect password. Try again or reset it.</FieldError>}
          <div className="flex w-full items-start justify-end">
            <button
              type="button"
              onClick={() => navigate('/auth/reset-password')}
              className="cursor-pointer text-base leading-6 font-semibold whitespace-nowrap text-ink"
            >
              Forgot password?
            </button>
          </div>
        </div>

        <Button disabled={!password}>Log In</Button>
      </AuthCard>
    </AuthLayout>
  )
}
