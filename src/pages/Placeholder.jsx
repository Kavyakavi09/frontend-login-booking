/**
 * "Main (placeholder dashboard)" from Figma: the skeleton page shown behind the
 * C51 / C51b call notifications. Used for Home and for the sidebar sections
 * that have no designed screen, so every sidebar tab is a real page.
 */
export default function Placeholder({ title, description }) {
  const bar = (w, tone = 'bg-border-default') => <span className={`block h-2.5 rounded-[5px] ${tone}`} style={{ width: w }} />
  return (
    <div className="flex flex-col gap-6 px-10 py-8">
      <h1 className="text-2xl leading-[31.2px] font-semibold text-ink-strong">{title}</h1>
      {description && <p className="text-sm leading-[18.2px] text-text-secondary">{description}</p>}
      <div className="flex gap-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex h-[110px] flex-1 flex-col gap-2.5 rounded-[14px] border border-border-default p-5">
            {bar(90, 'bg-border-control')}
            <span className="block h-[22px] w-[60px] rounded-[6px] bg-border-default" />
          </div>
        ))}
      </div>
      <div className="flex gap-4">
        {[0, 1].map((i) => (
          <div key={i} className="flex h-[380px] flex-1 flex-col gap-3 rounded-[14px] border border-border-default p-5">
            {bar(320, 'bg-border-control')}
            {bar(220)}
            {bar(320)}
            {bar(220)}
            {bar(320)}
            {bar(220)}
          </div>
        ))}
      </div>
    </div>
  )
}
