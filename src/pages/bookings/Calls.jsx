import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../../components/Icon'
import { ActionButton, ChevronLink, PageHeader, Toast } from '../../components/dashboard'
import { useTimedValue } from '../../hooks/useTimedValue'
import { useCallClock } from '../../state/callClockContext'
import { REQUESTS, UPCOMING } from './calls/data'
import DeclineModal from './calls/DeclineModal'
import NextCallCard from './calls/NextCallCard'
import RequestCard from './calls/RequestCard'
import RequestPanel from './calls/RequestPanel'
import SectionHead from './calls/SectionHead'
import StatCards from './calls/StatCards'
import UpcomingList from './calls/UpcomingList'

const TOAST_MS = 5000
const findRequest = (id) => REQUESTS.find((r) => r.id === id)

/** C1 — Calls: Landing (Fans) (+ C23 details panel, C36 decline, C49 menu, C48 / C50 call states). */
export default function Calls() {
  const { phase } = useCallClock()
  const [requests, setRequests] = useState(REQUESTS)
  const [upcoming, setUpcoming] = useState(UPCOMING)
  const [panelId, setPanelId] = useState(null)
  const [decliningId, setDecliningId] = useState(null)
  const [toast, showToast, hideToast] = useTimedValue(TOAST_MS) // { text, undo? }

  function removeRequest(id) {
    setRequests((list) => list.filter((r) => r.id !== id))
    setPanelId(null)
  }

  function decline(id) {
    const req = findRequest(id)
    const before = requests
    removeRequest(id)
    setDecliningId(null)
    showToast({ text: `Request declined · ${req.first} is refunded ${req.price}`, undo: () => setRequests(before) })
  }

  function accept(id) {
    const req = findRequest(id)
    removeRequest(id)
    showToast({ text: `Call booked with ${req.first} · ${req.whenShort}` })
  }

  return (
    <div className="flex flex-col gap-8 px-10 pt-8 pb-12">
      <PageHeader title="Bookings" description="Manage 1:1 call requests from fans and brands, and your upcoming calls.">
        <ActionButton as={Link} to="/bookings/availability">
          <Icon name="Calendar" size={16} className="text-ink-strong" />
          Manage availability &amp; Pricing
        </ActionButton>
      </PageHeader>

      <StatCards />

      <div className="flex items-start gap-6">
        <div className="flex w-[736px] shrink-0 flex-col gap-6">
          <div className="flex justify-end">
            <ChevronLink className="text-sm leading-[18.2px] font-medium text-text-primary">Past calls</ChevronLink>
          </div>

          {requests.length > 0 && (
            <section className="flex flex-col gap-3">
              <SectionHead label="NEEDS YOUR RESPONSE" count={requests.length} note="Unanswered requests expire after 48h, or 2h before the call" />
              {requests.map((r) => (
                <RequestCard
                  key={r.id}
                  req={r}
                  active={panelId === r.id}
                  onDetails={() => setPanelId(r.id)}
                  onDecline={() => setDecliningId(r.id)}
                  onAccept={() => accept(r.id)}
                />
              ))}
            </section>
          )}

          <UpcomingList items={upcoming} phase={phase} onCancelAll={() => setUpcoming([])} />
        </div>

        <aside className="flex w-[340px] shrink-0 flex-col gap-4">
          <NextCallCard phase={phase} />
          <div className="flex items-center gap-3 rounded-[12px] border border-border-default px-4 py-3">
            <Icon name="Sparkle" size={16} className="text-ink-strong" />
            <p className="w-[201px] text-[13px] leading-[16.9px] font-medium text-ink-strong">Your AI agent spoke with 2 brands — Zomato and Lenskart</p>
            <ChevronLink className="ml-auto text-[13px] leading-[16.9px] font-semibold text-ink-strong">View all</ChevronLink>
          </div>
        </aside>
      </div>

      {panelId && (
        <RequestPanel
          req={findRequest(panelId)}
          onClose={() => setPanelId(null)}
          onDecline={() => setDecliningId(panelId)}
          onAccept={() => accept(panelId)}
        />
      )}
      {decliningId && <DeclineModal req={findRequest(decliningId)} onClose={() => setDecliningId(null)} onConfirm={() => decline(decliningId)} />}
      {toast && (
        <Toast
          tone="strong"
          action={
            toast.undo && (
              <button
                type="button"
                onClick={() => {
                  toast.undo()
                  hideToast()
                }}
                className="cursor-pointer text-[13px] leading-[16.9px] font-bold text-white underline"
              >
                Undo
              </button>
            )
          }
        >
          {toast.text}
        </Toast>
      )}
    </div>
  )
}
