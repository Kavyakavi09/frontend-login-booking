import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthCard, AuthLayout } from '../../components/layout/AuthLayout'
import { Button, FieldError, TextField } from '../../components/ui'
import { useSession } from '../../state/sessionContext'
import { EXISTING_EMAIL } from '../../state/demoAccount'
import brandMark from '../../assets/brand-mark.png'
import iconMobile from '../../assets/icon-mobile.svg'
import iconEnvelope from '../../assets/icon-envelope.svg'
import iconGoogle from '../../assets/icon-google.svg'
import iconApple from '../../assets/icon-apple.svg'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** 3a — Sign In or Sign Up (Creator), email + phone variants (ACC-001 / ACC-001a). */
export default function SignIn() {
  const navigate = useNavigate()
  const { session, update } = useSession()
  const [mode, setMode] = useState('email')
  const [email, setEmail] = useState(session.email)
  const [phone, setPhone] = useState(session.phone)
  const [emailError, setEmailError] = useState(false)

  const value = mode === 'email' ? email : phone
  const canSubmit = value.trim().length > 0

  function handleSubmit(e) {
    e.preventDefault()
    if (!canSubmit) return
    if (mode === 'email') {
      if (!EMAIL_RE.test(email.trim())) {
        setEmailError(true)
        return
      }
      const normalized = email.trim().toLowerCase()
      const isExisting = normalized === EXISTING_EMAIL
      update({ email: normalized, isExisting })
      navigate(isExisting ? '/auth/password' : '/auth/create-password')
    } else {
      update({ phone: phone.trim(), isExisting: false })
      navigate('/auth/otp')
    }
  }

  function toggleMode() {
    setMode((m) => (m === 'email' ? 'phone' : 'email'))
    setEmailError(false)
  }

  return (
    <AuthLayout overlay="light">
      <AuthCard as="form" onSubmit={handleSubmit} noValidate>
        <div className="flex w-full flex-col items-center gap-6 overflow-clip px-12 pt-12 pb-8">
          <img src={brandMark} alt="Creators.app" className="size-[72px] rounded-[36px] object-cover" />

          <div className="flex w-full flex-col items-start gap-1 text-center">
            <h1 className="w-full font-geist text-xl leading-7 font-semibold text-text-primary">
              Welcome to Creators.app
            </h1>
            <p className="w-full text-base leading-6 font-normal text-text-secondary">
              Please sign in or sign up below.
            </p>
          </div>

          <div className="flex w-full items-center justify-between">
            <label htmlFor="identifier" className="text-base leading-6 font-semibold whitespace-nowrap text-text-primary">
              {mode === 'email' ? 'Email' : 'Mobile number'}
            </label>
            <button type="button" onClick={toggleMode} className="flex cursor-pointer items-center gap-1.5">
              <img src={mode === 'email' ? iconMobile : iconEnvelope} alt="" className="size-4" />
              <span className="text-base leading-6 font-semibold whitespace-nowrap text-text-secondary">
                {mode === 'email' ? 'Use Mobile Number' : 'Use Email'}
              </span>
            </button>
          </div>

          {mode === 'email' ? (
            <TextField
              id="identifier"
              type="email"
              autoComplete="email"
              placeholder="you@email.com"
              value={email}
              error={emailError}
              onChange={(e) => {
                setEmail(e.target.value)
                setEmailError(false)
              }}
            />
          ) : (
            <TextField
              id="identifier"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          )}

          {emailError && <FieldError>Please enter a valid email address.</FieldError>}

          <Button disabled={!canSubmit}>{mode === 'email' ? 'Continue with Email' : 'Send Code'}</Button>
        </div>

        <div className="h-px w-full shrink-0 bg-border-subtle" />

        {mode === 'email' && (
          <div className="flex w-full flex-col items-start gap-3 overflow-clip px-12 pt-8 pb-12">
            <SocialButton icon={iconGoogle} iconClass="pr-[2%]">
              Sign in with Google
            </SocialButton>
            <SocialButton icon={iconApple}>Sign in with Apple</SocialButton>
          </div>
        )}
      </AuthCard>
    </AuthLayout>
  )
}

function SocialButton({ icon, iconClass = '', children }) {
  return (
    <button
      type="button"
      className="flex w-full cursor-pointer items-center justify-center gap-2.5 overflow-clip rounded-[12px] border border-border-default bg-action-secondary px-6 py-2 transition-colors hover:bg-action-secondary-hover"
    >
      <span className={`relative size-5 shrink-0 overflow-clip ${iconClass}`}>
        <img src={icon} alt="" className="block size-full" />
      </span>
      <span className="text-base leading-6 font-semibold whitespace-nowrap text-text-primary">{children}</span>
    </button>
  )
}
