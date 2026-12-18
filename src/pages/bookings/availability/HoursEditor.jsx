import { useEffect, useRef, useState } from 'react'
import Icon from '../../../components/Icon'
import { useOutsideClick } from '../../../hooks/useOutsideClick'
import { H, LAST_SLOT, TIME_SLOTS } from './data'
import { fmtTime } from './format'

/** C25 — inline "+ Add hours" editor: start/end selects, confirm and cancel. */
export default function HoursEditor({ blocks, onAdd, onCancel }) {
  const lastEnd = blocks.length ? blocks.at(-1)[1] : 9 * H
  const [start, setStart] = useState(Math.min(lastEnd + H, 21 * H))
  const [end, setEnd] = useState(Math.min(lastEnd + 3 * H, LAST_SLOT))
  const [open, setOpen] = useState('start') // which time list is showing
  const ref = useRef(null)
  useOutsideClick(ref, () => setOpen(null), open !== null)

  const overlaps = blocks.some(([a, b]) => start < b && end > a)
  const valid = end > start && !overlaps
  const toggle = (which) => setOpen(open === which ? null : which)

  function pick(m) {
    if (open === 'start') {
      setStart(m)
      if (end <= m) setEnd(Math.min(m + 2 * H, LAST_SLOT))
      setOpen('end')
    } else {
      setEnd(m)
      setOpen(null)
    }
  }

  return (
    <div ref={ref} className="relative flex items-center gap-1.5 rounded-[10px] bg-surface-muted px-1.5 py-1">
      <TimeSelect label="Start time" value={start} active={open === 'start'} onClick={() => toggle('start')} />
      <span className="text-[13px] leading-[16.9px] text-text-secondary">–</span>
      <TimeSelect label="End time" value={end} active={open === 'end'} onClick={() => toggle('end')} />
      <button
        type="button"
        aria-label="Add these hours"
        disabled={!valid}
        onClick={() => onAdd([start, end])}
        className="flex size-7 cursor-pointer items-center justify-center rounded-[8px] bg-ink-strong text-white disabled:opacity-40"
      >
        <Icon name="Check" size={14} />
      </button>
      <button
        type="button"
        aria-label="Cancel"
        onClick={onCancel}
        className="flex size-7 cursor-pointer items-center justify-center rounded-[8px] border border-border-warm text-[11px] font-medium text-text-secondary"
      >
        ✕
      </button>
      {open && (
        <TimeList
          key={open}
          className={open === 'start' ? 'left-1.5' : 'left-[118px]'}
          value={open === 'start' ? start : end}
          blocks={blocks}
          onPick={pick}
        />
      )}
    </div>
  )
}

function TimeSelect({ label, value, active, onClick }) {
  return (
    <button
      type="button"
      aria-label={`${label}: ${fmtTime(value)}`}
      aria-haspopup="listbox"
      aria-expanded={active}
      onClick={onClick}
      className={`flex h-[33px] w-[92px] cursor-pointer items-center justify-between rounded-[8px] bg-white px-2.5 text-[13px] leading-[16.9px] font-medium text-ink-strong ${
        active ? 'border-[1.5px] border-ink-strong' : 'border border-border-warm'
      }`}
    >
      {fmtTime(value)}
      <Icon name="CaretDown" size={11} className="text-text-secondary" />
    </button>
  )
}

/** Time list; times already inside the day's hours are greyed out as "In use". */
function TimeList({ value, blocks, onPick, className }) {
  const listRef = useRef(null)
  const selectedRef = useRef(null)

  useEffect(() => {
    // Keep the selected time in view, a couple of rows below the top (as in Figma).
    if (selectedRef.current) listRef.current.scrollTop = selectedRef.current.offsetTop - 66
  }, [])

  return (
    <div
      className={`absolute top-[calc(100%+4px)] z-20 flex w-[190px] flex-col rounded-[10px] border border-border-warm bg-white pt-1.5 pr-1.5 pb-2.5 pl-1.5 shadow-popover ${className}`}
    >
      <div ref={listRef} role="listbox" className="relative flex max-h-[196px] flex-col gap-0.5 overflow-y-auto [scrollbar-width:none]">
        {TIME_SLOTS.map((m) => {
          const inUse = blocks.some(([a, b]) => m >= a && m <= b)
          const selected = m === value
          return (
            <button
              key={m}
              ref={selected ? selectedRef : undefined}
              type="button"
              role="option"
              aria-selected={selected}
              disabled={inUse}
              onClick={() => onPick(m)}
              className={`flex h-[31px] shrink-0 cursor-pointer items-center rounded-[6px] px-2.5 text-left text-[13px] leading-[16.9px] disabled:cursor-not-allowed ${
                inUse ? 'text-text-faint' : selected ? 'bg-surface-muted font-semibold text-ink-strong' : 'text-ink-strong hover:bg-surface-hover'
              }`}
            >
              <span className="flex-1">{fmtTime(m)}</span>
              {inUse && <span className="text-[10px] leading-[13px] font-medium">In use</span>}
              {selected && <Icon name="Check" size={12} className="text-ink-strong" />}
            </button>
          )
        })}
      </div>
      <div className="my-0.5 h-px bg-border-warm" />
      <p className="pt-0.5 text-[11px] leading-[14.3px] text-text-muted">Times already in your hours are greyed out.</p>
    </div>
  )
}
