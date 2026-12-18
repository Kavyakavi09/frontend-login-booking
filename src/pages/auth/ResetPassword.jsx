import { useNavigate } from 'react-router-dom'
import { AuthCard, AuthLayout } from '../../components/layout/AuthLayout'
import { BackButton, Button, EmailChip, StepHeading } from '../../components/ui'
import { useSession } from '../../state/sessionContext'

/** 3b-recovery-1 — Reset Password (Request), ACC-006. */
export default function ResetPassword() {
  const navigate = useNavigate()
  const { session } = useSession()

  return (
    <AuthLayout pinToPasswordCard>
      <AuthCard
        as="form"
        onSubmit={(e) => {
          e.preventDefault()
          navigate('/auth/check-inbox')
        }}
        className="gap-6 p-12"
      >
        <BackButton onClick={() => navigate('/auth/password')} />
        <EmailChip email={session.email} onEdit={() => navigate('/auth')} />
        <StepHeading title="Reset your password">We&apos;ll send a reset link to the email above.</StepHeading>
        <Button>Send Reset Link</Button>
      </AuthCard>
    </AuthLayout>
  )
}
