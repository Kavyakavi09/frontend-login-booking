/** "NEEDS YOUR RESPONSE  2 ……… note" row above a list. */
export default function SectionHead({ label, count, note }) {
  return (
    <div className="flex h-[18px] items-center gap-2">
      <h2 className="text-[11px] leading-[14.3px] font-semibold tracking-[0.6px] text-text-secondary">{label}</h2>
      <span className="flex h-[18px] min-w-[22px] items-center justify-center rounded-full bg-chip px-[7px] text-[11px] leading-[14.3px] font-semibold text-ink-strong">
        {count}
      </span>
      {note && <span className="ml-auto text-xs leading-[15.6px] text-text-muted">{note}</span>}
    </div>
  )
}
