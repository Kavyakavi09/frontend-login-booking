import { Fragment, useState } from 'react'
import Icon from '../../../components/Icon'
import { ActionButton, Avatar, Card, Chip, Popover } from '../../../components/dashboard'
import SectionHead from './SectionHead'

/** C1 "Upcoming" list (+ C49 "⋯" menu, C48 / C50 states of today's call). */
export default function UpcomingList({ items, phase, onCancelAll }) {
  const [menuFor, setMenuFor] = useState(null)
  return (
    <section className="relative flex flex-col gap-3">
      <SectionHead label="UPCOMING" count={items.length} />
      <Card as="div" className="flex flex-col">
        {items.length === 0 && <p className="px-5 py-8 text-center text-[13px] leading-[16.9px] text-text-secondary">No upcoming calls</p>}
        {items.map((item, i) => (
          <Fragment key={item.id}>
            {i > 0 && <div className="h-px bg-border-default" />}
            <UpcomingRow item={item} phase={phase} menuOpen={menuFor === item.id} onMore={() => setMenuFor(menuFor === item.id ? null : item.id)} />
          </Fragment>
        ))}
      </Card>
      {menuFor && (
        <Popover role="menu" onClose={() => setMenuFor(null)} className="top-[calc(100%+46px)] left-[287px] w-[200px] rounded-[12px] border border-border-default bg-danger p-1.5">
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onCancelAll()
              setMenuFor(null)
            }}
            className="flex h-[35px] w-full cursor-pointer items-center justify-center rounded-[8px] px-2.5 text-[13px] leading-[16.9px] font-medium text-white hover:bg-white/10"
          >
            Cancel all upcoming calls
          </button>
        </Popover>
      )}
    </section>
  )
}

function UpcomingRow({ item, phase, menuOpen, onMore }) {
  const today = item.today
  return (
    <div className="flex h-[86px] items-center gap-4 px-5 py-4">
      <div className={`flex size-[54px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-[10px] ${today ? 'bg-ink-strong' : 'bg-chip'}`}>
        <span className={`text-[10px] leading-[13px] font-semibold tracking-[0.5px] ${today ? 'text-on-dark' : 'text-text-muted'}`}>{item.day}</span>
        <span className={`text-lg leading-[23.4px] font-semibold ${today ? 'text-white' : 'text-ink-strong'}`}>{item.date}</span>
      </div>
      <div className="flex flex-1 gap-2">
        <Avatar src={item.photo} />
        <div className="flex flex-col gap-1">
          <span className="text-sm leading-[18.2px] font-semibold text-ink-strong">{item.name}</span>
          <span className="flex items-center gap-2 text-[13px] leading-[16.9px] text-text-secondary">
            <Icon name={item.icon} size={13} />
            {item.meta}
          </span>
        </div>
      </div>
      {today ? <TodayStatus phase={phase} /> : <ActionButton size="sm">Details</ActionButton>}
      <button
        type="button"
        aria-label={`More actions for ${item.name}`}
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        onClick={onMore}
        className="flex size-[34px] cursor-pointer items-center justify-center rounded-[8px] text-base leading-[20.8px] font-bold text-text-primary hover:bg-chip"
      >
        ⋯
      </button>
    </div>
  )
}

/** Status chip + join button for today's call, following the call clock. */
function TodayStatus({ phase }) {
  if (phase === 'later') {
    return (
      <Chip tone="white" size="md" icon="Clock">
        Starts in 2h 15m
      </Chip>
    )
  }
  const live = phase === 'live'
  return (
    <>
      {live ? (
        <Chip tone="live" size="md" dot>
          Live
        </Chip>
      ) : (
        <Chip tone="success" size="md" icon="Clock">
          Starts in 8 min
        </Chip>
      )}
      <ActionButton size="sm" variant={live ? 'danger' : 'primary'}>
        <Icon name="VideoCamera" size={14} />
        {live ? 'Join now' : 'Join'}
      </ActionButton>
    </>
  )
}
