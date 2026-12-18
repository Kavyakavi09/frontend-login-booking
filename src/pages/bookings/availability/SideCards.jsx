import { ActionButton, Card, CloseButton, PillSelect, SectionTitle } from '../../../components/dashboard'
import { BOOKING_RULES } from './data'
import { fmtDayRange, monthShort } from './format'

/** C5 right column — "Unavailable days". */
export function UnavailableDaysCard({ days, onRemove, onAdd }) {
  return (
    <Card className="flex flex-col gap-3 p-5">
      <SectionTitle title="Unavailable days">No one can book you on these days. If your AI agent is on, it still takes brand calls.</SectionTitle>
      {days.map((entry) => (
        <div key={entry.id} className="flex items-center gap-3 rounded-[10px] bg-sidebar px-3 py-2.5">
          <div className="flex w-11 flex-col items-center">
            <span className="text-[10px] leading-[13px] font-semibold text-text-muted">{monthShort(entry.start).toUpperCase()}</span>
            <span className="text-[15px] leading-[19.5px] font-semibold whitespace-nowrap text-ink-strong">{fmtDayRange(entry)}</span>
          </div>
          <div className="flex flex-1 flex-col gap-0.5">
            <span className="text-[13px] leading-[16.9px] font-semibold text-ink-strong">{entry.note || 'Unavailable'}</span>
            <span className="text-xs leading-[15.6px] text-text-secondary">Unavailable all day</span>
          </div>
          <CloseButton label="Remove" onClick={() => onRemove(entry.id)} className="px-1 text-xs leading-[15.6px] text-text-muted" />
        </div>
      ))}
      <ActionButton size="sm" className="w-full" onClick={onAdd}>
        Add unavailable days
      </ActionButton>
    </Card>
  )
}

/** C5 right column — "Booking rules". */
export function BookingRulesCard({ rules, onChange, onReset }) {
  return (
    <Card className="flex flex-col gap-3.5 p-5">
      <SectionTitle title="Booking rules">Recommended settings — most creators keep these.</SectionTitle>
      {BOOKING_RULES.map(({ key, label, options }) => (
        <div key={key} className="flex items-center gap-2.5">
          <span className="flex-1 text-[13px] leading-[16.9px] font-medium text-text-primary">{label}</span>
          <PillSelect label={label} value={rules[key]} options={options} onChange={(value) => onChange(key, value)} />
        </div>
      ))}
      <button
        type="button"
        onClick={onReset}
        className="mt-1 w-fit cursor-pointer text-xs leading-[15.6px] font-semibold text-text-primary hover:underline"
      >
        Reset to recommended
      </button>
    </Card>
  )
}

/** C5 right column — "Barter collaborations" (read-only status). */
export function BarterCard() {
  return (
    <Card className="flex flex-col gap-2.5 p-5">
      <SectionTitle title="Barter collaborations">
        Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count.
      </SectionTitle>
      <div className="flex items-center gap-2">
        <span className="size-2 rounded-full bg-ink-strong" />
        <span className="text-[13px] leading-[16.9px] font-semibold whitespace-nowrap text-ink-strong">
          Available to you — under 10,000 Instagram followers
        </span>
      </div>
      <p className="text-xs leading-[15.6px] text-text-secondary">
        AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.
      </p>
    </Card>
  )
}
