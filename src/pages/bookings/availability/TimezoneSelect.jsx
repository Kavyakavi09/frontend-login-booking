import Icon from '../../../components/Icon'
import { TIMEZONES } from './data'

/** 180px timezone picker in the page header (native select, Figma styling). */
export default function TimezoneSelect({ value, onChange }) {
  return (
    <span className="relative flex h-[39px] w-[180px] items-center rounded-[10px] border border-border-default bg-white">
      <Icon name="Globe" size={14} className="pointer-events-none absolute left-[15px] text-text-secondary" />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Timezone"
        className="size-full cursor-pointer appearance-none bg-transparent pr-8 pl-[37px] text-[13px] leading-[16.9px] font-medium text-text-primary outline-none"
      >
        {TIMEZONES.map((tz) => (
          <option key={tz}>{tz}</option>
        ))}
      </select>
      <Icon name="CaretDown" size={12} className="pointer-events-none absolute right-[13px] text-text-secondary" />
    </span>
  )
}
