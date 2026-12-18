import { useState } from 'react'
import Icon from '../../../components/Icon'
import { ActionButton, Checkbox, CloseButton, Modal } from '../../../components/dashboard'
import { DECLINE_REASONS } from './data'

const MESSAGE_LIMIT = 300

/** C36 — Decline · Fan (modal). */
export default function DeclineModal({ req, onClose, onConfirm }) {
  const [reason, setReason] = useState(DECLINE_REASONS[0])
  const [message, setMessage] = useState('')
  const [sendLink, setSendLink] = useState(true)
  const title = `Decline ${req.first}’s request?`

  return (
    <Modal width={560} onClose={onClose} label={title}>
      <div className="flex flex-col gap-[18px] p-7">
        <div className="flex items-center gap-3">
          <div className="flex flex-1 flex-col gap-[3px]">
            <h2 className="text-[19px] leading-[24.7px] font-semibold text-ink-strong">{title}</h2>
            <p className="text-[13px] leading-[16.9px] text-text-secondary">
              {req.whenShort} · {req.type} · {req.mins} min · {req.price}
            </p>
          </div>
          <CloseButton onClick={onClose} />
        </div>

        <div role="group" aria-labelledby="decline-reason" className="flex flex-col gap-2">
          <span id="decline-reason" className="text-[13px] leading-[16.9px] font-semibold text-text-primary">
            Reason
          </span>
          <div className="flex flex-wrap gap-2">
            {DECLINE_REASONS.map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={reason === r}
                onClick={() => setReason(r)}
                className={`cursor-pointer rounded-full px-3 text-[13px] leading-[16.9px] font-medium ${
                  reason === r ? 'h-[31px] bg-ink-strong text-white' : 'h-[33px] border border-border-default bg-white text-text-primary hover:bg-action-secondary'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="flex gap-1.5 text-[13px] leading-[16.9px]">
            <span className="font-semibold text-text-primary">Message for {req.first}</span>
            <span className="text-text-muted">(optional)</span>
          </span>
          <span className="text-xs leading-[17px] text-text-secondary">{req.first} will see this. A short note on why helps.</span>
          <span className="flex flex-col gap-2.5 rounded-[10px] border border-border-default px-3.5 pt-3 pb-2.5 focus-within:border-[1.5px] focus-within:border-ink-strong">
            <textarea
              value={message}
              maxLength={MESSAGE_LIMIT}
              onChange={(e) => setMessage(e.target.value)}
              rows={2}
              placeholder={`e.g. “So sorry ${req.first}, I’m travelling that day — would love to chat another time!”`}
              className="resize-none text-sm leading-[21px] text-ink-strong outline-none placeholder:text-text-placeholder"
            />
            <span className="self-end text-[11px] leading-[14.3px] text-text-muted">
              {message.length} / {MESSAGE_LIMIT}
            </span>
          </span>
        </label>

        <div className="flex gap-2.5">
          <Checkbox size={18} checked={sendLink} onChange={setSendLink} label="Send my booking link" />
          <div className="flex flex-col gap-0.5">
            <span className="text-sm leading-[18.2px] font-medium text-ink-strong">Send my booking link so {req.first} can pick another time</span>
            <span className="text-xs leading-[15.6px] text-text-secondary">They’ll see your open times for the next 30 days.</span>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-[10px] bg-chip px-3 py-2.5">
          <Icon name="Wallet" size={14} className="text-text-primary" />
          <span className="text-xs leading-[17px] text-text-primary">
            {req.first} gets {req.pronoun} {req.price} back automatically. The slot opens up for others.
          </span>
        </div>

        <div className="flex items-center justify-end gap-2.5">
          <ActionButton onClick={onClose}>Cancel</ActionButton>
          <ActionButton variant="danger" onClick={onConfirm}>
            Decline request
          </ActionButton>
        </div>
      </div>
    </Modal>
  )
}
