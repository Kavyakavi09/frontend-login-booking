import { Link, NavLink } from 'react-router-dom'
import Icon from '../Icon'
import { Avatar } from '../dashboard'
import { NAV } from './navItems'

const ITEM = 'flex items-center justify-between rounded-[8px] px-2.5'

function NavItem({ icon, text, badge, to }) {
  const body = (
    <>
      <span className="flex items-center gap-2.5">
        <Icon name={icon} size={16} className="text-text-secondary" />
        <span className="text-base leading-6 text-text-primary">{text}</span>
      </span>
      {badge && (
        <span className="flex size-[18px] items-center justify-center rounded-[9px] bg-danger text-xs leading-4 text-white">
          {badge}
        </span>
      )}
    </>
  )
  return (
    <NavLink
      to={to}
      className={({ isActive }) => `${ITEM} ${isActive ? 'h-11 border border-border-default bg-white' : 'h-[42px] hover:bg-white/60'}`}
    >
      {body}
    </NavLink>
  )
}

/** 266px dashboard sidebar shared by every Bookings frame. */
export default function Sidebar() {
  return (
    <aside className="sticky top-0 flex h-screen min-h-[1024px] w-[266px] shrink-0 flex-col gap-5 border-r border-border-subtle bg-sidebar px-5 py-6">
      <div className="flex items-center gap-2">
        <span className="size-6 rounded-[6px] bg-ink-strong" />
        <span className="font-geist text-base leading-6 font-semibold text-text-primary">Creators.app</span>
      </div>

      <div className="flex flex-col gap-2">
        <p className="pt-1 pb-1.5 text-xs leading-4 text-text-tertiary">YOUR WEBSITE</p>
        <Link to="/website" className="flex h-14 items-center gap-2.5 rounded-[12px] border border-border-default bg-white px-3">
          <Avatar initials="AK" size={32} tone="account" />
          <span className="flex-1 font-manrope text-[13px] leading-[17.8px] font-medium text-text-primary">creators.app/aanya</span>
          <Icon name="CaretRight" size={14} className="text-text-primary" />
        </Link>
      </div>

      <nav aria-label="Dashboard" className="flex flex-col gap-5">
        {NAV.map((group) => (
          <div key={group.label} className="flex flex-col gap-0.5">
            <p className="pt-1 pb-1.5 pl-2.5 text-xs leading-4 text-text-tertiary">{group.label}</p>
            {group.items.map((item) => (
              <NavItem key={item.text} {...item} />
            ))}
          </div>
        ))}
      </nav>

      <div className="flex-1" />

      <div className="flex h-[63px] items-center justify-between rounded-[12px] border border-border-default bg-white px-2.5">
        <Avatar initials="KD" size={32} tone="account" />
        <div className="w-[130px] min-w-0">
          <p className="font-manrope text-sm leading-6 font-semibold text-text-primary">Karina Dang</p>
          <p className="truncate font-manrope text-[11px] leading-4 text-text-tertiary">karinadang.design@gmail.com</p>
        </div>
        <span className="flex flex-col gap-px text-text-secondary">
          <Icon name="CaretDown" size={16} className="rotate-180" />
          <Icon name="CaretDown" size={16} />
        </span>
      </div>
    </aside>
  )
}
