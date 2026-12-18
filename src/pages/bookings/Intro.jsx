import { Link } from 'react-router-dom'
import Icon from '../../components/Icon'
import { ActionButton, Chip, PageHeader } from '../../components/dashboard'

/** C0 (alt) — Bookings: First-time intro (Hero + Get started). */
export default function Intro() {
  return (
    <div className="flex flex-col gap-5 px-10 pt-10 pb-12">
      <PageHeader size="lg" title="Bookings" description="Get booked for 1:1 calls by fans and brands." />

      {/* Intro Hero */}
      <section className="flex h-[404px] items-center gap-10 overflow-hidden rounded-[24px] bg-ink-strong px-14 py-[52px]">
        <div className="flex w-[582px] shrink-0 flex-col gap-[18px]">
          <p className="text-xs leading-[15.6px] font-semibold tracking-[2px] text-on-dark-subtle">BOOKINGS · 1:1 CALLS</p>
          <h2 className="text-[38px] leading-[46px] font-semibold text-white">
            Get paid for your time,
            <br />
            and let brands come to you
          </h2>
          <p className="w-[520px] text-base leading-[25px] text-on-dark">
            Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and
            prices — and approve every request.
          </p>
          <div className="flex">
            <Link
              to="/bookings/availability"
              className="flex h-12 items-center gap-2 rounded-[12px] bg-white px-[22px] text-[15px] leading-[19.5px] font-semibold text-ink-strong transition-colors hover:bg-surface-base"
            >
              Set up bookings
              <Icon name="ArrowUpRight" size={16} />
            </Link>
          </div>
          <p className="text-[13px] leading-[16.9px] text-on-dark-muted">
            Takes about 3 minutes. Nothing goes live until you share your link.
          </p>
        </div>

        <div className="relative h-[300px] w-[360px] shrink-0">
          <span className="absolute -top-[60px] left-5 size-[420px] rounded-full border-[1.5px] border-white/[0.07]" />
          <span className="absolute top-0 left-20 size-[300px] rounded-full border-[1.5px] border-white/[0.09]" />
          <span className="absolute top-[60px] left-[140px] size-[180px] rounded-full border-[1.5px] border-white/[0.12]" />

          <div
            className="absolute top-[70px] left-[38px] flex w-[260px] origin-top-left flex-col gap-2.5 rounded-[14px] bg-white p-4 shadow-toast"
            style={{ transform: 'rotate(3deg)' }}
          >
            <div className="flex items-center gap-2">
              <span className="flex size-[25px] items-center justify-center rounded-[12px] bg-chip text-[9px] leading-[11.7px] font-semibold text-text-primary">
                P
              </span>
              <div className="flex flex-1 flex-col gap-px">
                <span className="text-[13px] leading-[16.9px] font-semibold text-ink-strong">Priya Sharma</span>
                <span className="whitespace-nowrap text-[11px] leading-[14.3px] text-text-secondary">Video · 30 min · Thu 4:00 PM</span>
              </div>
              <span className="text-[13px] leading-[16.9px] font-semibold text-ink-strong">₹1,500</span>
            </div>
            <div className="flex gap-1.5">
              <span className="flex h-[35px] flex-1 items-center justify-center rounded-[10px] border border-border-default text-[13px] font-semibold text-ink-strong">
                Decline
              </span>
              <span className="flex h-[35px] flex-1 items-center justify-center rounded-[10px] bg-ink-strong text-[13px] font-semibold text-white">
                Accept
              </span>
            </div>
          </div>

          <div className="absolute top-[210px] left-[150px] flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1.5 shadow-dialog">
            <Icon name="Handshake" size={12} className="text-ink-strong" />
            <span className="text-[11px] leading-[14.3px] font-semibold text-ink-strong">Nike wants a collab call</span>
          </div>
        </div>
      </section>

      {/* Get started */}
      <section className="overflow-hidden rounded-[20px] border border-border-default">
        <div className="flex items-center gap-2.5 border-b border-border-default px-7 py-[18px]">
          <p className="text-xs leading-[15.6px] font-semibold tracking-[1.6px] text-text-secondary">
            GET STARTED · 2 STEPS + 2 s OPTIONAL
          </p>
          <span className="flex-1" />
          <span className="flex gap-1">
            <span className="h-1 w-7 rounded-[2px] bg-border-default" />
            <span className="h-1 w-7 rounded-[2px] bg-border-default" />
          </span>
          <span className="text-xs leading-[15.6px] font-medium text-text-secondary">0 of 2 done</span>
        </div>
        <div className="flex">
          <div className="flex h-[202px] flex-1 flex-col gap-2.5 border-r border-border-default px-7 pt-6 pb-7">
            <StepNum n="1" />
            <h3 className="text-[17px] leading-[22.1px] font-semibold text-ink-strong">Set your hours &amp; prices</h3>
            <p className="text-sm leading-[21px] text-text-secondary">
              Pick when people can book you and what each call costs — all on one page.
            </p>
            <div className="mt-1">
              <ActionButton as={Link} to="/bookings/availability" size="sm" variant="primary">
                <Icon name="Calendar" size={14} />
                Set hours &amp; prices
              </ActionButton>
            </div>
          </div>
          <div className="flex h-[202px] flex-1 flex-col gap-2.5 px-7 pt-6 pb-7">
            <StepNum n="2" />
            <div className="flex items-center gap-2">
              <h3 className="text-[17px] leading-[22.1px] font-semibold text-ink-strong">Let AI take brand calls</h3>
              <Chip>Optional</Chip>
            </div>
            <p className="w-[490px] text-sm leading-[21px] text-text-secondary">
              Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

function StepNum({ n }) {
  return (
    <span className="flex size-[30px] items-center justify-center rounded-[8px] bg-chip text-[13px] leading-[16.9px] font-semibold text-text-primary">
      {n}
    </span>
  )
}
