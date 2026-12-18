import { useState } from 'react'
import Icon from '../../../components/Icon'
import { ActionButton, CloseButton, Modal } from '../../../components/dashboard'
import { BOOKED_CALLS, TODAY } from './data'
import { dayKey, daysBetween, fmtDayRange, fmtFullDay, monthShort } from './format'
import MonthCalendar from './MonthCalendar'

const overlaps = (entry, a, b) => dayKey(entry.start) <= dayKey(b) && dayKey(entry.end) >= dayKey(a)

/** C27 — "Add unavailable days" modal: pick a day or a range, add an optional note. */
export default function AddUnavailableModal({ existing, onClose, onAdd }) {
  const [month, setMonth] = useState(new Date(TODAY.getFullYear(), TODAY.getMonth(), 1))
  const [anchor, setAnchor] = useState(null) // first day clicked
  const [other, setOther] = useState(null) // second day clicked
  const [note, setNote] = useState('')

  const range = anchor && { lo: other && other < anchor ? other : anchor, hi: other && other > anchor ? other : anchor }
  const count = range ? daysBetween(range.lo, range.hi) : 0
  const affected = range ? BOOKED_CALLS.filter((c) => overlaps({ start: c.date, end: c.date }, range.lo, range.hi)) : []
  const notesThisMonth = existing.filter((o) => o.start.getMonth() === month.getMonth() && o.start.getFullYear() === month.getFullYear())

  function pick(d) {
    // Start a new range unless this click closes one without swallowing existing unavailable days.
    const closesRange = anchor && !other && !existing.some((o) => overlaps(o, d < anchor ? d : anchor, d < anchor ? anchor : d))
    if (closesRange) setOther(d)
    else {
      setAnchor(d)
      setOther(null)
    }
  }

  return (
    <Modal width={560} onClose={onClose} label="Add unavailable days">
      <div className="flex flex-col gap-[18px] p-7">
        <div className="flex gap-3">
          <div className="flex flex-1 flex-col gap-1">
            <h2 className="text-xl leading-[26px] font-semibold text-ink-strong">Add unavailable days</h2>
            <p className="text-[13px] leading-[16.9px] text-text-secondary">Pick the days you’re not available. No one can book you on these days.</p>
          </div>
          <CloseButton onClick={onClose} className="h-5 text-[15px] leading-[19.5px] text-text-secondary" />
        </div>

        <MonthCalendar
          month={month}
          onMonthChange={setMonth}
          range={range}
          isPast={(d) => dayKey(d) < dayKey(TODAY)}
          isBlocked={(d) => existing.some((o) => overlaps(o, d, d))}
          onPick={pick}
        >
          {notesThisMonth.map((o) => (
            <p key={o.id} className="text-[11px] leading-[14.3px] text-text-muted">
              {monthShort(o.start)} {fmtDayRange(o)} is already unavailable ({o.note || 'Unavailable'})
            </p>
          ))}
        </MonthCalendar>

        {range && (
          <div className="flex items-center gap-2 rounded-[10px] bg-surface-muted px-3 py-2.5">
            <Icon name="Calendar" size={14} className="text-ink-strong" />
            <span className="text-[13px] leading-[16.9px] font-semibold text-ink-strong">
              {count > 1 ? `${fmtFullDay(range.lo)} – ${fmtFullDay(range.hi)}` : fmtFullDay(range.lo)} · {count} day{count > 1 ? 's' : ''}{' '}
              unavailable
            </span>
          </div>
        )}

        <label className="flex flex-col gap-1.5">
          <span className="text-xs leading-[15.6px] font-semibold text-text-primary">Note for yourself (optional)</span>
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="h-10 rounded-[10px] border border-border-warm px-3 text-sm leading-[18.2px] text-ink-strong outline-none focus:border-ink-strong"
          />
        </label>

        {affected.length > 0 && <BookedCallsWarning calls={affected} />}

        <div className="flex justify-end gap-2.5">
          <ActionButton onClick={onClose}>Cancel</ActionButton>
          <ActionButton variant="primary" disabled={!range} onClick={() => onAdd({ start: range.lo, end: range.hi, note: note.trim() })}>
            Add unavailable days
          </ActionButton>
        </div>
      </div>
    </Modal>
  )
}

function BookedCallsWarning({ calls }) {
  return (
    <div role="alert" className="flex flex-col gap-2.5 rounded-[12px] bg-warning-bg px-4 py-3.5">
      <div className="flex items-center gap-2">
        <Icon name="Warning" size={14} className="text-warning" />
        <span className="text-[13px] leading-[16.9px] font-semibold text-warning">
          {calls.length} booked call{calls.length > 1 ? 's' : ''} fall on these days
        </span>
      </div>
      {calls.map((c) => (
        <div key={c.who} className="flex items-center gap-2">
          <span className="text-[13px] leading-[16.9px] font-semibold text-ink-strong">{c.who}</span>
          <span className="text-xs leading-[15.6px] text-text-secondary">{c.text}</span>
        </div>
      ))}
      <p className="text-[13px] leading-[19px] text-warning">
        These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get your booking link to pick another time.
      </p>
    </div>
  )
}
