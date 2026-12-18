import Icon from '../Icon'
import { ActionButton, Avatar, CloseButton } from '../dashboard'

const COPY = {
  soon: {
    eyebrow: 'STARTS IN 10 MIN',
    title: 'Your call with Kabir is coming up',
    secondary: 'Remind me in 5 min',
    primary: 'Open lobby',
  },
  live: {
    eyebrow: 'LIVE NOW',
    title: 'Kabir is waiting — your call has started',
    secondary: 'Dismiss',
    primary: 'Join now',
  },
}

/** C51 / C51b — top-right call notification shown on any dashboard page. */
export default function CallNotification({ phase, onClose, onRemind, onJoin }) {
  const live = phase === 'live'
  const copy = COPY[phase]
  return (
    <div role="status" className="fixed top-6 right-6 z-50 flex w-[360px] flex-col gap-3 rounded-[16px] border border-border-default bg-white p-4 shadow-notification">
      <div className="flex gap-3">
        <Avatar initials="K" size={40} />
        <div className="flex flex-1 flex-col gap-[3px]">
          <span
            className={`flex items-center gap-1.5 text-[11px] leading-[14.3px] font-semibold tracking-[0.4px] ${live ? 'text-live' : 'text-text-secondary'}`}
          >
            {live && <span className="size-2 rounded-full bg-danger-strong" />}
            {copy.eyebrow}
          </span>
          <p className="text-[15px] leading-[19.5px] font-semibold text-ink-strong">{copy.title}</p>
          <p className="text-xs leading-[15.6px] text-text-secondary">Kabir Singh · Video · 30 min</p>
        </div>
        <CloseButton onClick={onClose} className="h-[17px] text-[13px] leading-[16.9px] font-medium text-text-muted" />
      </div>
      <div className="flex gap-2">
        <ActionButton size="sm" className="w-[160px]" onClick={live ? onClose : onRemind}>
          {copy.secondary}
        </ActionButton>
        <ActionButton size="sm" variant={live ? 'danger' : 'primary'} className="flex-1" onClick={onJoin}>
          <Icon name="VideoCamera" size={14} />
          {copy.primary}
        </ActionButton>
      </div>
    </div>
  )
}
