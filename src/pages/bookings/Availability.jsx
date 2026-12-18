import { useEffect, useRef, useState } from 'react'
import { Link, useBlocker, useNavigate } from 'react-router-dom'
import Icon from '../../components/Icon'
import { ActionButton, PageHeader, Toast } from '../../components/dashboard'
import { useTimedValue } from '../../hooks/useTimedValue'
import { useSession } from '../../state/sessionContext'
import AddUnavailableModal from './availability/AddUnavailableModal'
import BookingLinkPill from './availability/BookingLinkPill'
import LeaveConfirmModal from './availability/LeaveConfirmModal'
import { BarterCard, BookingRulesCard, UnavailableDaysCard } from './availability/SideCards'
import TimezoneSelect from './availability/TimezoneSelect'
import WeeklyHoursCard from './availability/WeeklyHoursCard'
import { INITIAL_AVAILABILITY } from './availability/data'
import { useAvailabilityDraft } from './availability/useAvailabilityDraft'

const SAVE_DELAY_MS = 900 // simulated request
const TOAST_MS = 3500
/** Figma: C40b (saved toast) → C1 — "Once the user makes the booking they can see the booking status." */
const SHOW_SAVED_BEFORE_CALLS_MS = 2000

/** C5 — Calls: Availability (+ C25 add hours, C26/C26b copy hours, C27 unavailable days, save + leave states). */
export default function Availability() {
  const navigate = useNavigate()
  const { session, update } = useSession()
  const { draft, dirty, dispatch } = useAvailabilityDraft(session.availability ?? INITIAL_AVAILABILITY)

  const [editing, setEditing] = useState(null) // day with the "+ Add hours" editor open
  const [copyFrom, setCopyFrom] = useState(null) // day with the copy popover open
  const [addingDays, setAddingDays] = useState(false)
  const [saving, setSaving] = useState(false)
  const [savedToast, showSavedToast] = useTimedValue(TOAST_MS)

  function save(then) {
    setSaving(true)
    setTimeout(() => {
      update({ availability: draft, availabilitySaved: true })
      dispatch({ type: 'markSaved', draft })
      setSaving(false)
      showSavedToast(true)
      then?.()
    }, SAVE_DELAY_MS)
  }

  // Any way out of the page with unsaved changes (back link, sidebar, call
  // notification, browser back) opens "Save changes to availability?" (C41).
  const blocker = useBlocker(({ currentLocation, nextLocation }) => dirty && !saving && currentLocation.pathname !== nextLocation.pathname)
  const blockerRef = useRef(blocker)

  // After a save, show the toast (C40b), then go on to the Calls page (C1).
  // Editing again in the meantime cancels it, so nothing unsaved is left behind.
  const busy = Boolean(dirty || editing || copyFrom || addingDays)
  useEffect(() => {
    if (!savedToast || busy) return
    const t = setTimeout(() => navigate('/bookings'), SHOW_SAVED_BEFORE_CALLS_MS)
    return () => clearTimeout(t)
  }, [savedToast, busy, navigate])
  useEffect(() => {
    blockerRef.current = blocker
  })

  return (
    <div className="flex flex-col gap-6 px-10 pt-7 pb-12">
      <Link
        to="/bookings"
        className="flex w-fit items-center gap-1.5 text-[13px] leading-[16.9px] font-medium text-text-secondary hover:text-ink-strong"
      >
        <Icon name="ArrowLeft" size={14} />
        Bookings
      </Link>

      <PageHeader title="Availability " description="Set when people can book you, and what your calls cost.">
        <TimezoneSelect value={draft.tz} onChange={(tz) => dispatch({ type: 'setTimezone', tz })} />
        {saving ? (
          <ActionButton loading className="w-[92px]">
            Saving...
          </ActionButton>
        ) : (
          <ActionButton variant="primary" disabled={!dirty && !editing} onClick={() => save()}>
            Save availability
          </ActionButton>
        )}
      </PageHeader>

      <div className="flex items-start gap-6">
        <WeeklyHoursCard
          hours={draft.hours}
          editing={editing}
          copyFrom={copyFrom}
          onEditingChange={setEditing}
          onCopyFromChange={setCopyFrom}
          dispatch={dispatch}
        />
        <div className="flex w-[360px] shrink-0 flex-col gap-4">
          <UnavailableDaysCard
            days={draft.off}
            onRemove={(id) => dispatch({ type: 'removeUnavailable', id })}
            onAdd={() => setAddingDays(true)}
          />
          <BookingRulesCard
            rules={draft.rules}
            onChange={(key, value) => dispatch({ type: 'setRule', key, value })}
            onReset={() => dispatch({ type: 'resetRules' })}
          />
          <BarterCard />
        </div>
      </div>

      <BookingLinkPill />

      {savedToast && <Toast>Availability saved · Your booked calls stay as they are</Toast>}

      {addingDays && (
        <AddUnavailableModal
          existing={draft.off}
          onClose={() => setAddingDays(false)}
          onAdd={(entry) => {
            dispatch({ type: 'addUnavailable', entry })
            setAddingDays(false)
          }}
        />
      )}

      {blocker.state === 'blocked' && !saving && (
        <LeaveConfirmModal
          onDiscard={() => blocker.proceed()}
          onKeepEditing={() => blocker.reset()}
          onSave={() => save(() => blockerRef.current.proceed?.())}
        />
      )}
    </div>
  )
}
