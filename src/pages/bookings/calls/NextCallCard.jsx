import { ActionButton, Avatar, Chip } from '../../../components/dashboard'
import { NEXT_CALL_COPY } from './data'

/** Dark "Next call" card in the C1 right column; copy follows the call clock. */
export default function NextCallCard({ phase }) {
  const copy = NEXT_CALL_COPY[phase]
  return (
    <section aria-label="Next call" className="flex flex-col gap-3.5 rounded-[14px] bg-ink-strong p-5">
      <div className="flex items-center">
        <Chip tone="dark">{copy.chip}</Chip>
        <span className="ml-auto text-xs leading-[15.6px] font-medium text-on-dark">{copy.right}</span>
      </div>
      <div className="flex items-center gap-3">
        <Avatar initials="K" size={40} tone="dark" />
        <div className="flex flex-col gap-[3px]">
          <span className="text-[15px] leading-[19.5px] font-semibold text-white">Kabir Singh</span>
          <span className="text-xs leading-[15.6px] text-on-dark">Today · 4:00 PM · Video · 30 min</span>
        </div>
      </div>
      <ActionButton size="sm" variant={phase === 'live' ? 'danger' : 'on-dark'} disabled={phase === 'later'}>
        {copy.button}
      </ActionButton>
      <p className="text-[11px] leading-[14.3px] text-text-muted">{copy.hint}</p>
    </section>
  )
}
