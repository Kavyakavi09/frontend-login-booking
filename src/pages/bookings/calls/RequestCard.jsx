import Icon from '../../../components/Icon'
import { ActionButton, Avatar, ChevronLink } from '../../../components/dashboard'
import { RespondChip, TypeChip } from './CallChips'

/** C1 "Needs your response" card. `active` draws the 2px outline while its side panel is open. */
export default function RequestCard({ req, active, onDetails, onDecline, onAccept }) {
  return (
    <article className={`flex flex-col gap-3.5 rounded-[14px] p-5 ${active ? 'border-2 border-ink-strong' : 'border border-border-default'}`}>
      <div className="flex gap-3.5">
        <div className="flex flex-1 gap-2">
          <Avatar src={req.photo} />
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <h3 className="text-[15px] leading-[19.5px] font-semibold text-ink-strong">{req.name}</h3>
              <TypeChip type={req.type} mins={req.mins} />
            </div>
            <span className="text-[13px] leading-[16.9px] text-text-secondary">{req.handle}</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <span className="text-[15px] leading-[19.5px] font-semibold text-ink-strong">{req.price}</span>
          <RespondChip>{req.respond}</RespondChip>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="flex items-center gap-1.5 text-[13px] leading-[16.9px] font-medium text-text-primary">
          <Icon name="Calendar" size={14} className="text-text-secondary" />
          {req.when}
        </span>
        {req.conflict && (
          <span className="flex w-fit items-center gap-1.5 rounded-[6px] bg-chip px-2 py-1 text-[11px] leading-[14.3px] font-medium text-text-primary">
            <Icon name="Clock" size={11} />
            {req.conflict}
          </span>
        )}
      </div>
      <div className="flex items-center gap-2.5">
        <ChevronLink onClick={onDetails}>View details</ChevronLink>
        <span className="flex-1" />
        <ActionButton size="sm" onClick={onDecline}>
          Decline
        </ActionButton>
        <ActionButton size="sm" variant="primary" onClick={onAccept}>
          Accept
        </ActionButton>
      </div>
    </article>
  )
}
