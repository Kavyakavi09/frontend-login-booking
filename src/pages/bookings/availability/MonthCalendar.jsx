import Icon from '../../../components/Icon'
import { MONTHS, WEEKDAY_INITIALS, dayKey, monthWeeks, sameDay } from './format'

function dayClass({ isEdge, isFirst, isLast, selected, past, blocked }) {
  if (isEdge) return `bg-ink-strong font-semibold text-white ${isFirst ? 'rounded-l-[8px]' : ''} ${isLast ? 'rounded-r-[8px]' : ''}`
  if (selected) return 'bg-border-default font-semibold text-ink-strong'
  if (past) return 'text-text-faint'
  if (blocked) return 'text-text-muted'
  return 'rounded-[8px] text-ink-strong hover:bg-surface-muted'
}

/**
 * Month grid from C27 with range highlighting. `range` is { lo, hi } (hi may
 * equal lo); `isPast` / `isBlocked` disable days.
 */
export default function MonthCalendar({ month, onMonthChange, range, isPast, isBlocked, onPick, children }) {
  const shift = (n) => onMonthChange(new Date(month.getFullYear(), month.getMonth() + n, 1))
  const inRange = (d) => range && dayKey(d) >= dayKey(range.lo) && dayKey(d) <= dayKey(range.hi)

  return (
    <div className="flex flex-col gap-1.5 rounded-[12px] border border-border-warm p-4">
      <div className="flex items-center">
        <button type="button" aria-label="Previous month" onClick={() => shift(-1)} className="cursor-pointer text-text-secondary">
          <Icon name="CaretLeft" size={14} />
        </button>
        <span aria-live="polite" className="flex-1 text-center text-sm leading-[18.2px] font-semibold text-ink-strong">
          {MONTHS[month.getMonth()]} {month.getFullYear()}
        </span>
        <button type="button" aria-label="Next month" onClick={() => shift(1)} className="cursor-pointer text-text-secondary">
          <Icon name="CaretRight" size={14} />
        </button>
      </div>
      <div className="grid grid-cols-7">
        {WEEKDAY_INITIALS.map((w) => (
          <span key={w} className="flex h-6 items-center justify-center text-[11px] leading-[14.3px] font-medium text-text-muted">
            {w}
          </span>
        ))}
      </div>
      {monthWeeks(month).map((week, wi) => (
        <div key={wi} className="grid grid-cols-7">
          {week.map((d, di) => {
            if (!d) return <span key={di} className="h-9" />
            const past = isPast(d)
            const blocked = isBlocked(d)
            const selected = inRange(d)
            const isFirst = selected && sameDay(d, range.lo)
            const isLast = selected && sameDay(d, range.hi)
            return (
              <button
                key={di}
                type="button"
                aria-pressed={selected}
                disabled={past || blocked}
                onClick={() => onPick(d)}
                className={`flex h-9 cursor-pointer items-center justify-center text-[13px] leading-[16.9px] disabled:cursor-not-allowed ${dayClass({
                  isEdge: isFirst || isLast,
                  isFirst,
                  isLast,
                  selected,
                  past,
                  blocked,
                })}`}
              >
                {d.getDate()}
              </button>
            )
          })}
        </div>
      ))}
      {children}
    </div>
  )
}
