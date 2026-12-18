import Icon from '../../../components/Icon'
import { STATS } from './data'

/** Four stat cards under the C1 header, with the divider below. */
export default function StatCards() {
  return (
    <div className="-mt-2 flex w-[1093px] flex-col gap-6">
      <div className="flex gap-6">
        {STATS.map((label) => (
          <StatCard key={label} label={label} value="1,000" delta="+12" />
        ))}
      </div>
      <div className="h-px bg-stat-border" />
    </div>
  )
}

function StatCard({ label, value, delta }) {
  return (
    <div className="flex h-[134px] w-[255px] flex-col gap-5 rounded-[7px] border border-stat-border bg-white px-2.5 pt-2.5 pb-6">
      <div className="flex h-16 gap-[5px] rounded-[4px] bg-stat-surface p-1.5">
        <span className="flex size-[19px] items-center justify-center rounded-[4px] bg-stat-icon-bg">
          <Icon name="Broadcast" size={15} className="text-stat-icon" />
        </span>
        <div className="flex flex-col gap-[3px]">
          <span className="text-[15px] leading-[21px] text-stat-label">{label}</span>
          <span className="text-lg leading-5 font-semibold text-black">{value}</span>
        </div>
      </div>
      <div className="flex items-center gap-1 pl-0.5">
        <Icon name="TrendUp" size={17} className="text-stat-positive" />
        <span className="text-base leading-[22.4px] text-stat-positive">
          {delta} <span className="font-medium text-stat-hint">from last week</span>
        </span>
      </div>
    </div>
  )
}
