import { useState } from 'react'
import { ActionButton, Checkbox, Popover } from '../../../components/dashboard'
import { DAYS, WEEKDAY_COUNT } from './data'
import { fmtRange, listDays, sameBlocks } from './format'

/** Figma pre-ticks the weekdays; if those already match, the other open days instead. */
function initialPicks(others, same, hours) {
  const open = others.filter((d) => !same.includes(d) && hours[d].on)
  const weekdays = open.filter((d) => DAYS.indexOf(d) < WEEKDAY_COUNT)
  return weekdays.length ? weekdays : open
}

/** C26 / C26b — "Copy Monday’s hours to" popover. */
export default function CopyHoursPopover({ day, hours, onClose, onCopy }) {
  const source = hours[day]
  const others = DAYS.filter((d) => d !== day)
  const same = others.filter((d) => hours[d].on && sameBlocks(hours[d].blocks, source.blocks))
  const [picked, setPicked] = useState(() => initialPicks(others, same, hours))

  const label = picked.length === 1 ? `Copy to ${picked[0]}` : `Copy to ${picked.length} days`
  const toggle = (d, on) => setPicked(on ? [...picked, d] : picked.filter((x) => x !== d))

  return (
    <Popover
      role="dialog"
      aria-label={`Copy ${day}’s hours`}
      onClose={onClose}
      className="top-[calc(100%+27px)] right-0 flex w-[280px] flex-col gap-2.5 rounded-[12px] border border-border-warm bg-white p-4 shadow-popover-md"
    >
      <p className="text-sm leading-[18.2px] font-semibold text-ink-strong">Copy {day}’s hours to</p>
      <p className="text-xs leading-[15.6px] text-text-secondary">
        {source.on && source.blocks.length ? source.blocks.map(fmtRange).join(', ') : 'Unavailable'}
      </p>
      {same.length > 0 && (
        <p className="rounded-[8px] bg-surface-muted px-2.5 py-2 text-xs leading-4 text-text-primary">
          {listDays(same)} already {same.length > 1 ? 'have' : 'has'} these hours — nothing to copy there.
        </p>
      )}
      {others.map((d) => {
        const isSame = same.includes(d)
        const hint = isSame ? 'Same hours' : !hours[d].on ? 'Turns it on' : null
        return (
          <div key={d} className="flex h-[26px] items-center gap-2.5">
            <Checkbox size={18} label={d} muted={isSame} disabled={isSame} checked={picked.includes(d)} onChange={(on) => toggle(d, on)} />
            <span className={`flex-1 text-[13px] leading-[16.9px] font-medium ${isSame ? 'text-text-muted' : 'text-text-primary'}`}>{d}</span>
            {hint && <span className="text-[11px] leading-[14.3px] font-medium text-text-muted">{hint}</span>}
          </div>
        )
      })}
      <p className="text-[11px] leading-[14.3px] text-text-muted">Replaces the hours on the days you pick.</p>
      <div className="flex justify-end gap-2">
        <ActionButton size="sm" onClick={onClose}>
          Cancel
        </ActionButton>
        <ActionButton size="sm" variant="primary" disabled={!picked.length} onClick={() => onCopy(picked)}>
          {picked.length ? label : 'Copy'}
        </ActionButton>
      </div>
    </Popover>
  )
}
