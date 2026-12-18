import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthCard, AuthLayout } from '../../components/layout/AuthLayout'
import { BackButton, Button, EmailChip, FieldError, PasswordField, StepHeading } from '../../components/ui'
import { useSession } from '../../state/sessionContext'

const isStrong = (pw) => pw.length >= 8 && /[a-z]/i.test(pw) && /\d/.test(pw) && /[^a-z0-9]/i.test(pw)

/** 3c — Continue with Email (New Account), incl. "Weak password" error. */
export default function CreatePassword() {
  const navigate = useNavigate()
  const { session } = useSession()
  const [password, setPassword] = useState('')
  const [touched, setTouched] = useState(false)


  const strong = isStrong(password)
  const showError = touched && password.length > 0 && !strong

  function handleSubmit(e) {
    e.preventDefault()
    setTouched(true)
    if (!strong) return
    navigate('/profile')
  }

  return (
    <AuthLayout>
      <AuthCard as="form" onSubmit={handleSubmit} noValidate className="gap-6 p-12">
        <BackButton onClick={() => navigate('/auth')} />
        <EmailChip email={session.email} onEdit={() => navigate('/auth')} />
        <StepHeading title="Create a password">You&apos;re creating a new Creators.app account.</StepHeading>

        <div className="flex w-full flex-col items-start gap-3">
          <PasswordField
            autoFocus
            autoComplete="new-password"
            placeholder="Create a password"
            value={password}
            error={showError}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => setTouched(true)}
          />
          {showError ? (
            <FieldError>Password must be 8+ characters and include a letter, a number, and a symbol</FieldError>
          ) : (
            <p className="w-full font-inter text-xs leading-normal font-normal text-text-tertiary">
              Use 8+ characters with a mix of letters, numbers &amp; symbols.
            </p>
          )}
        </div>

        <Button disabled={!password || showError}>Create Account</Button>
      </AuthCard>
    </AuthLayout>
  )
}
