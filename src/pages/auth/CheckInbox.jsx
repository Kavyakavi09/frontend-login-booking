import { useNavigate } from 'react-router-dom'
import { AuthCard, AuthLayout } from '../../components/layout/AuthLayout'
import { BackButton, Button, EmailChip, StepHeading } from '../../components/ui'
import { useSession } from '../../state/sessionContext'

/** 3b-recovery-2 — Check Your Inbox, ACC-006. */
export default function CheckInbox() {
  const navigate = useNavigate()
  const { session } = useSession()

  return (
    <AuthLayout pinToPasswordCard>
      <AuthCard className="gap-6 p-12">
        <BackButton onClick={() => navigate('/auth/reset-password')} />
        <EmailChip email={session.email} onEdit={() => navigate('/auth')} />
        <StepHeading title="Check your inbox">We&apos;ve sent a password reset link to {session.email}.</StepHeading>
        <Button type="button" onClick={() => navigate('/auth/password')}>
          Back to Log In
        </Button>
        <button
          type="button"
          onClick={() => navigate('/auth/reset-password')}
          className="cursor-pointer text-center font-inter text-[13px] leading-[15.7px] font-normal whitespace-nowrap text-text-tertiary"
        >
          Didn&apos;t get it? Resend link
        </button>
      </AuthCard>
    </AuthLayout>
  )
}
