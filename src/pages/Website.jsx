import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon'
import SitePreview from '../components/SitePreview'
import { useSession } from '../state/sessionContext'

const COLORS = [
  { name: 'Purple', value: '#592eff' },
  { name: 'Charcoal', value: '#000100' },
  { name: 'Orange', value: '#ff4d00' },
  { name: 'Red', value: '#e9281f' },
]
const FONTS = [
  { name: 'Geist', family: "'Geist', sans-serif" },
  { name: 'Figtree', family: "'Figtree', sans-serif" },
  { name: 'DM Sans', family: "'DM Sans', sans-serif" },
  { name: 'Urbanist', family: "'Urbanist', sans-serif" },
]
const SCALE = 791 / 1440 // Figma shows the 1440px site at 0.5493×

/** 3g — Your Website (Preview + Customize) — New. */
export default function Website() {
  const navigate = useNavigate()
  const { session, update } = useSession()
  const [color, setColor] = useState(session.siteColor ?? COLORS[0].value)
  const [font, setFont] = useState(session.siteFont ?? FONTS[0].name)
  const handle = session.username || 'aanya'
  const fontFamily = FONTS.find((f) => f.name === font).family

  function finish() {
    update({ siteColor: color, siteFont: font })
    navigate('/bookings')
  }

  return (
    <div className="min-h-full bg-white pb-[100px] font-inter">
      <header className="pt-10 text-center">
        <h1 className="text-[30px] leading-[36px] font-bold text-text-primary">Here&apos;s your website</h1>
        <p className="mt-1 text-[15px] leading-[18px] text-text-secondary">
          Preview and customize the look — you can always change this later.
        </p>
      </header>

      <div className="mt-[42px] ml-12 flex w-[1335px] items-start gap-[23px]">
        {/* Browser Chrome */}
        <div className="flex flex-col">
          <div className="w-[800px] overflow-hidden rounded-[16px] border border-border-default bg-white shadow-browser">
            <div className="flex h-11 items-center gap-2 bg-surface-base pl-4">
              <span className="size-2 rounded-full bg-chrome-dot" />
              <span className="size-2 rounded-full bg-chrome-dot" />
              <span className="size-2 rounded-full bg-chrome-dot" />
              <span className="ml-0 rounded-full bg-white px-3 py-[5px] text-xs leading-[15px] text-text-tertiary">
                creators.app/{handle}
              </span>
            </div>
            <div className="site-scroll h-[719px] overflow-x-hidden overflow-y-auto">
              <div style={{ zoom: SCALE }}>
                <SitePreview accent={color} font={fontFamily} handle={handle} />
              </div>
            </div>
          </div>

          <div className="mt-[42px] flex gap-[17px]">
            <button
              type="button"
              onClick={finish}
              className="flex h-16 cursor-pointer items-center rounded-[8px] bg-brand px-6 text-base leading-[19px] font-medium text-white transition-colors hover:bg-brand-hover"
            >
              Complete Building the Website
            </button>
            <button
              type="button"
              onClick={() => navigate('/bookings')}
              className="flex h-16 w-[217px] cursor-pointer items-center justify-center rounded-[8px] border border-border-default bg-action-secondary text-base leading-[19px] font-normal text-text-primary transition-colors hover:bg-action-secondary-hover"
            >
              Skip to Dashboard
            </button>
          </div>
        </div>

        <div className="mt-1 flex w-[512px] flex-col gap-[13px]">
          {/* Customize Panel */}
          <section className="flex h-[574px] flex-col gap-6 rounded-[16px] border border-border-default bg-white p-7 shadow-card">
            <h2 className="text-[20px] leading-6 font-bold text-text-primary">Make it yours</h2>
            <p className="text-[13px] leading-4 text-text-secondary">Pick a look for your site. You can change this anytime.</p>

            <p className="text-[13px] leading-4 font-medium text-text-secondary">Color</p>
            <div className="flex gap-4" role="radiogroup" aria-label="Color">
              {COLORS.map((c) => {
                const active = c.value === color
                return (
                  <button
                    key={c.name}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setColor(c.value)}
                    className="flex w-12 cursor-pointer flex-col items-center gap-1.5"
                  >
                    <span
                      className={`flex size-12 items-center justify-center rounded-full ${active ? 'border-2 border-ink-digit' : ''}`}
                    >
                      <span className="size-9 rounded-full" style={{ background: c.value }} />
                    </span>
                    <span className="text-[11px] leading-[13px] text-text-tertiary">{c.name}</span>
                  </button>
                )
              })}
            </div>

            <p className="text-[13px] leading-4 font-medium text-text-secondary">Font</p>
            <div className="flex flex-col gap-2.5" role="radiogroup" aria-label="Font">
              {FONTS.map((f) => {
                const active = f.name === font
                return (
                  <button
                    key={f.name}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setFont(f.name)}
                    className={`flex cursor-pointer items-center gap-3 rounded-[10px] bg-surface-base px-3.5 py-2.5 text-left ${
                      active ? 'border-[1.5px] border-ink-digit' : 'border border-border-default'
                    }`}
                  >
                    <span className="text-lg leading-[23px] text-text-primary" style={{ fontFamily: f.family }}>
                      Aa
                    </span>
                    <span className="text-[13px] leading-4 text-text-primary">{f.name}</span>
                  </button>
                )
              })}
            </div>
          </section>

          <section className="flex flex-col gap-6 rounded-[16px] border border-border-default bg-white p-7 shadow-card">
            {[
              ['Image', 'Post exclusive content for your subscribers'],
              ['CreditCard', 'Sell memberships & one-off unlocks'],
              ['LinkSimple', 'Replace every other bio link with this one'],
            ].map(([icon, text]) => (
              <div key={text} className="flex items-center gap-3">
                <Icon name={icon} size={19} className="text-text-primary" />
                <span className="text-base leading-[19px] text-text-secondary">{text}</span>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  )
}
