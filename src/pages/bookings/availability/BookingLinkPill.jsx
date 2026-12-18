import Icon from '../../../components/Icon'
import { useTimedValue } from '../../../hooks/useTimedValue'

const BOOKING_LINK = 'creator.link/aisha'

/** Floating "Your booking page" pill, bottom-right of the Bookings screens. */
export default function BookingLinkPill() {
  const [copied, setCopied] = useTimedValue(1500)
  return (
    <div className="fixed right-8 bottom-6 z-30 flex items-center gap-2.5 rounded-full border border-border-default bg-white py-2 pr-2 pl-4 shadow-popover">
      <Icon name="Globe" size={16} className="text-text-primary" />
      <div className="flex flex-col">
        <span className="text-[11px] leading-[14.3px] font-medium text-text-secondary">Your booking page</span>
        <span className="text-[13px] leading-[16.9px] font-semibold text-ink-strong">{BOOKING_LINK}</span>
      </div>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(BOOKING_LINK)
          setCopied(true)
        }}
        className="h-[35px] cursor-pointer rounded-full border border-border-default bg-white px-3.5 text-[13px] font-semibold text-ink-strong hover:bg-action-secondary"
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
      <button type="button" className="flex h-[33px] cursor-pointer items-center gap-2 rounded-full bg-ink-strong px-3.5 text-[13px] font-semibold text-white">
        <Icon name="ArrowUpRight" size={14} />
        Open
      </button>
    </div>
  )
}
