import { Checkbox } from '../../../components/dashboard'
import CopyHoursPopover from './CopyHoursPopover'
import HoursEditor from './HoursEditor'
import { fmtRange } from './format'

/** One weekday in "Weekly hours": on/off, its time blocks, "+" and "Copy". */
export default function DayRow({ day, hours, editing, copyOpen, onToggle, onRemoveBlock, onStartAdd, onAddBlock, onCancelAdd, onToggleCopy, onCloseCopy, onCopy }) {
  const { on, blocks } = hours[day]
  return (
    <div className="relative flex min-h-[57px] items-center gap-4 py-3">
      <Checkbox checked={on} onChange={onToggle} label={day} />
      <span className={`w-[100px] text-sm leading-[18.2px] ${on ? 'font-semibold text-ink-strong' : 'font-medium text-text-muted'}`}>{day}</span>
      <div className="flex w-[468px] flex-wrap items-center gap-2">
        {!on && <span className="text-[13px] leading-[16.9px] text-text-muted">Unavailable</span>}
        {on && blocks.map((block, i) => <TimeBlock key={block.join('-')} block={block} onRemove={() => onRemoveBlock(i)} />)}
        {on && !editing && (
          <button
            type="button"
            aria-label={`Add hours on ${day}`}
            onClick={onStartAdd}
            className="flex size-[30px] cursor-pointer items-center justify-center rounded-[8px] border border-border-default text-base leading-[20.8px] font-medium text-text-primary hover:bg-action-secondary"
          >
            +
          </button>
        )}
        {on && editing && <HoursEditor blocks={blocks} onAdd={onAddBlock} onCancel={onCancelAdd} />}
      </div>
      <button
        type="button"
        aria-expanded={copyOpen}
        aria-haspopup="dialog"
        onClick={onToggleCopy}
        className={`ml-auto cursor-pointer text-xs leading-[15.6px] hover:text-ink-strong ${copyOpen ? 'font-semibold text-ink-strong' : 'font-medium text-text-muted'}`}
      >
        Copy
      </button>
      {copyOpen && <CopyHoursPopover day={day} hours={hours} onClose={onCloseCopy} onCopy={onCopy} />}
    </div>
  )
}

function TimeBlock({ block, onRemove }) {
  const text = fmtRange(block)
  return (
    <span className="group relative flex h-[33px] items-center rounded-[8px] border border-border-control bg-white px-3 text-[13px] leading-[16.9px] font-medium text-ink-strong">
      {text}
      <button
        type="button"
        aria-label={`Remove ${text}`}
        onClick={onRemove}
        className="absolute -top-1.5 -right-1.5 hidden size-4 cursor-pointer items-center justify-center rounded-full bg-ink-strong text-[9px] text-white group-focus-within:flex group-hover:flex"
      >
        ✕
      </button>
    </span>
  )
}
