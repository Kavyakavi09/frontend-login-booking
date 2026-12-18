import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { AuthCard, AuthLayout } from '../../components/layout/AuthLayout'
import { BackButton, Button, FieldError, StepHeading } from '../../components/ui'
import { useSession } from '../../state/sessionContext'
import { DEMO_OTP } from '../../state/demoAccount'

const LENGTH = 6
const RESEND_SECONDS = 30

/** 3e — OTP Verification (ACC-004), incl. "Incorrect code" error. */
export default function Otp() {
  const navigate = useNavigate()
  const { session } = useSession()
  const [digits, setDigits] = useState(Array(LENGTH).fill(''))
  const [error, setError] = useState(false)
  const [seconds, setSeconds] = useState(RESEND_SECONDS)
  const inputs = useRef([])

  useEffect(() => {
    if (seconds <= 0) return
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [seconds])

  if (!session.phone) return <Navigate to="/auth" replace />

  const code = digits.join('')
  const complete = code.length === LENGTH

  function setDigit(i, v) {
    const next = [...digits]
    next[i] = v
    setDigits(next)
    setError(false)
  }

  function handleChange(i, e) {
    const v = e.target.value.replace(/\D/g, '')
    if (!v) return setDigit(i, '')
    if (v.length > 1) {
      // Paste of several digits: spread them across the boxes.
      const next = [...digits]
      v.slice(0, LENGTH - i)
        .split('')
        .forEach((d, k) => (next[i + k] = d))
      setDigits(next)
      setError(false)
      inputs.current[Math.min(i + v.length, LENGTH - 1)]?.focus()
      return
    }
    setDigit(i, v)
    if (i < LENGTH - 1) inputs.current[i + 1]?.focus()
  }

  function handleKeyDown(i, e) {
    if (e.key === 'Backspace' && !digits[i] && i > 0) inputs.current[i - 1]?.focus()
    if (e.key === 'ArrowLeft' && i > 0) inputs.current[i - 1]?.focus()
    if (e.key === 'ArrowRight' && i < LENGTH - 1) inputs.current[i + 1]?.focus()
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!complete) return
    if (code !== DEMO_OTP) {
      setError(true)
      return
    }
    navigate('/profile')
  }

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0')
  const ss = String(seconds % 60).padStart(2, '0')

  return (
    <AuthLayout>
      <AuthCard as="form" onSubmit={handleSubmit} noValidate className="gap-6 p-12">
        <BackButton onClick={() => navigate('/auth')} />
        <StepHeading title="Enter verification code">We sent a 6-digit code to {session.phone}.</StepHeading>

        <div className="flex w-full items-start justify-between">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => (inputs.current[i] = el)}
              value={d}
              autoFocus={i === 0}
              inputMode="numeric"
              autoComplete={i === 0 ? 'one-time-code' : 'off'}
              aria-label={`Digit ${i + 1}`}
              onChange={(e) => handleChange(i, e)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              onFocus={(e) => e.target.select()}
              className={`size-14 shrink-0 rounded-[8px] bg-surface-raised text-center font-inter text-xl font-medium outline-none ${
                error
                  ? 'border-[1.5px] border-error text-error'
                  : 'border border-border-default text-ink-digit focus:border-text-secondary'
              }`}
            />
          ))}
        </div>

        {error && <FieldError>That code didn&apos;t match. Try again.</FieldError>}

        <div className="flex w-full items-start justify-center gap-1 text-xs leading-4 font-normal whitespace-nowrap">
          <p className="text-text-secondary">Didn&apos;t get a code?</p>
          {seconds > 0 ? (
            <p className="text-text-primary">
              Resend in {mm}:{ss}
            </p>
          ) : (
            <button
              type="button"
              onClick={() => {
                setSeconds(RESEND_SECONDS)
                setDigits(Array(LENGTH).fill(''))
                setError(false)
                inputs.current[0]?.focus()
              }}
              className="cursor-pointer text-text-primary underline"
            >
              Resend code
            </button>
          )}
        </div>

        <Button disabled={!complete}>Verify</Button>
      </AuthCard>
    </AuthLayout>
  )
}
