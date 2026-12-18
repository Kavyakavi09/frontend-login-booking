import Icon from '../../../components/Icon'
import { ActionButton, Avatar, Chip, CloseButton, SidePanel } from '../../../components/dashboard'
import { RespondChip } from './CallChips'

/** C23 — View details · Fan request (side panel). */
export default function RequestPanel({ req, onClose, onDecline, onAccept }) {
  const rows = [
    { icon: 'VideoCamera', label: 'Call', value: `${req.type} call · ${req.mins} min` },
    { icon: 'Calendar', label: 'When', value: `${req.when} IST`, sub: req.conflictLong },
    {
      icon: 'Wallet',
      label: 'Payment',
      value: `${req.price} paid`,
      sub: `Held safely until you accept. Refunded to ${req.first} automatically if you decline.`,
    },
  ]
  return (
    <SidePanel label={`${req.name} request details`} onClose={onClose}>
      <div className="flex gap-3.5">
        <Avatar initials={req.name[0]} size={52} />
        <div className="flex flex-1 flex-col gap-1">
          <h2 className="text-[19px] leading-[24.7px] font-semibold text-ink-strong">{req.name}</h2>
          <span className="text-[13px] leading-[16.9px] text-text-secondary">{req.since}</span>
          <div className="flex gap-1.5">
            {req.firstTime && <Chip>First-time booking</Chip>}
            <RespondChip>{req.respond}</RespondChip>
          </div>
        </div>
        <CloseButton onClick={onClose} className="h-[21px] text-base leading-[20.8px] text-text-secondary" />
      </div>
      <div className="h-px bg-border-default" />
      <dl className="flex flex-col gap-3.5">
        {rows.map((row) => (
          <div key={row.label} className="flex gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-chip">
              <Icon name={row.icon} size={15} className="text-text-primary" />
            </span>
            <div className="flex flex-col gap-0.5">
              <dt className="text-xs leading-[15.6px] text-text-secondary">{row.label}</dt>
              <dd className="text-sm leading-[18.2px] font-semibold text-ink-strong">{row.value}</dd>
              {row.sub && <dd className="text-xs leading-[17px] text-text-muted">{row.sub}</dd>}
            </div>
          </div>
        ))}
      </dl>
      <div className="flex flex-col gap-1.5 rounded-[12px] bg-chip px-4 py-3.5">
        <span className="text-xs leading-[15.6px] font-semibold text-text-secondary">Message from {req.first}</span>
        <p className="text-sm leading-[21px] text-text-primary">{req.message}</p>
      </div>
      <div className="mt-auto flex items-center justify-end gap-2.5 border-t border-border-default pt-4">
        <ActionButton variant="danger-outline" onClick={onDecline}>
          Decline
        </ActionButton>
        <ActionButton variant="primary" onClick={onAccept}>
          Accept
        </ActionButton>
      </div>
    </SidePanel>
  )
}
