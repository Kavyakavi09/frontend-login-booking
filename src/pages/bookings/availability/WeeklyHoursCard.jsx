import { Fragment } from 'react'
import Icon from '../../../components/Icon'
import { Card, SectionTitle } from '../../../components/dashboard'
import { DAYS } from './data'
import DayRow from './DayRow'

/** C5 left column — "Weekly hours". `editing` / `copyFrom` name the day whose editor or popover is open. */
export default function WeeklyHoursCard({ hours, editing, copyFrom, onEditingChange, onCopyFromChange, dispatch }) {
  return (
    <Card className="flex w-[716px] shrink-0 flex-col gap-[18px] p-6">
      <div className="flex flex-col gap-1">
        <SectionTitle size="md" title="Weekly hours">
          Set when you’re free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI
          agent’s hours while it’s on.
        </SectionTitle>
      </div>

      <div className="flex flex-col">
        {DAYS.map((day, i) => (
          <Fragment key={day}>
            {i > 0 && <div className="h-px bg-border-default" />}
            <DayRow
              day={day}
              hours={hours}
              editing={editing === day}
              copyOpen={copyFrom === day}
              onToggle={(on) => dispatch({ type: 'toggleDay', day, on })}
              onRemoveBlock={(index) => dispatch({ type: 'removeBlock', day, index })}
              onStartAdd={() => {
                onCopyFromChange(null)
                onEditingChange(day)
              }}
              onAddBlock={(block) => {
                dispatch({ type: 'addBlock', day, block })
                onEditingChange(null)
              }}
              onCancelAdd={() => onEditingChange(null)}
              onToggleCopy={() => {
                onEditingChange(null)
                onCopyFromChange(copyFrom === day ? null : day)
              }}
              onCloseCopy={() => onCopyFromChange(null)}
              onCopy={(to) => {
                dispatch({ type: 'copyHours', from: day, to })
                onCopyFromChange(null)
              }}
            />
          </Fragment>
        ))}
      </div>

      <div className="flex gap-2.5 rounded-[10px] bg-sidebar px-3.5 py-3">
        <Icon name="Shield" size={14} className="mt-0.5 text-text-primary" />
        <p className="text-xs leading-[18px] text-text-primary">
          Changes to your hours only apply to new bookings — calls already booked won’t change. Every request needs your approval,
          and unanswered requests expire after 48h or 2h before the call.
        </p>
      </div>
    </Card>
  )
}
