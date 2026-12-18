import Icon from './Icon'
import heroImg from '../assets/site-hero.jpg'
import avatarImg from '../assets/site-avatar.jpg'
import flatlayImg from '../assets/site-flatlay.jpg'
import placeholderImg from '../assets/brand-mark.png'

/**
 * "1a — Creator Website Home (Desktop)" — rendered at its real 1440px size and
 * shrunk with CSS zoom inside the 3g browser frame (Figma shows it at 0.5493×).
 * `accent` and `font` come from the "Make it yours" panel.
 */
export default function SitePreview({ accent, font, handle }) {
  return (
    <div className="bg-white text-text-primary" style={{ width: 1440, fontFamily: font, '--accent': accent }}>
      {/* Header · Sticky */}
      <header className="sticky top-0 z-10 flex h-[73px] items-center justify-between border-b border-border-default bg-white px-10">
        <nav className="flex items-center gap-[31px] text-base leading-[21px] font-semibold">
          <span className="relative text-text-primary">
            Home
            <span className="absolute -bottom-[3px] left-0 h-[2px] w-full bg-text-primary" />
          </span>
          <span className="text-text-secondary">Exclusive</span>
        </nav>
        <div className="flex items-center">
          <span className="mt-4 text-base leading-[21px] font-semibold">Log In</span>
          <span className="ml-[22px] flex h-[49px] items-center rounded-[8px] bg-[var(--accent)] px-6 text-base font-semibold text-white">
            Join
          </span>
          <span className="ml-4 flex size-9 items-center justify-center rounded-[18px] bg-action-secondary">
            <Icon name="PaperPlaneTilt" size={16} className="text-text-primary" />
          </span>
        </div>
      </header>

      <div className="flex items-start gap-0 px-20 pb-16">
        {/* Column 1 · Profile */}
        <div className="flex w-[384px] shrink-0 flex-col gap-[25px] pt-5">
          <div className="relative overflow-hidden rounded-t-[24px] rounded-b-[16px] bg-surface-base pb-5">
            <div className="relative h-[400px] overflow-hidden rounded-[24px]">
              <img src={heroImg} alt="" className="size-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 h-[194px] bg-gradient-to-b from-transparent to-black/60" />
            </div>
            <div className="-mt-[52px] flex flex-col items-center gap-[15px] px-[22px]">
              <div className="flex flex-col items-center gap-1.5">
                <div className="relative size-[108px] rounded-full border-[3px] border-[var(--accent)] bg-white p-1.5">
                  <img src={avatarImg} alt="" className="size-full rounded-full object-cover" />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[22px] leading-[29px] font-semibold">Maya Chen</span>
                  <Icon name="SealCheck" size={18} className="text-text-primary" />
                </div>
              </div>
              <p className="text-center text-sm leading-[18px] text-text-secondary">
                Yoga teacher &amp; wellness coach · slow living advocate. Sharing what&apos;s helping me build a life
                that feels good, one mindful step at a time{' '}
                <span className="font-semibold text-[var(--accent)]">see more</span>
              </p>
              <div className="flex w-full items-center justify-center gap-2.5">
                <span className="flex h-[49px] flex-1 items-center justify-center rounded-[8px] bg-[var(--accent)] text-base font-semibold text-white">
                  Send Enquiry
                </span>
                <span className="flex h-12 flex-1 items-center justify-center gap-[5px] rounded-[12px] border border-border-default bg-white text-base font-semibold">
                  Connect <Icon name="CaretDown" size={14} />
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[18px] rounded-[16px] bg-surface-base p-3">
            <p className="text-lg leading-6 font-semibold">Highlights</p>
            <div className="flex items-center gap-2 overflow-hidden">
              {['Yoga', 'Recipes', 'Studio', 'Q&A', 'Travel', 'Tips'].map((h) => (
                <div key={h} className="flex w-[60px] shrink-0 flex-col items-center gap-1.5">
                  <img src={placeholderImg} alt="" className="size-[60px] rounded-[12px] object-cover" />
                  <span className="w-full text-center text-[10px] leading-[13px] font-medium text-text-secondary">{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Column 2 · Posts feed */}
        <div className="ml-6 flex w-[550px] shrink-0 flex-col gap-[14px] pt-5">
          <div className="flex gap-2.5">
            {['All', 'Members Only', 'Public'].map((c, i) => (
              <span
                key={c}
                className={`flex h-[38px] items-center rounded-[18px] px-4 text-sm leading-[18px] font-semibold ${
                  i === 0 ? 'bg-text-primary text-white' : 'border border-border-default bg-white text-text-secondary'
                }`}
              >
                {c}
              </span>
            ))}
          </div>
          <p className="text-[15px] leading-[19px] font-semibold">Recent</p>

          <Post time="1h ago" pinned caption="Sunday market haul + what's in my studio bag this week">
            <Grid tiles={5} more="+3" />
          </Post>
          <Divider />
          <Post time="2h ago">
            <p className="text-base leading-[21px] font-medium">
              Three things I wish someone told me before my first year of teaching yoga: your body will not look like
              your students&apos; bodies, rest is a practice not a reward, and the...
            </p>
            <span className="text-[13px] leading-[17px] font-semibold text-ink">see more</span>
          </Post>
          <Divider />
          <Post time="5h ago" caption="Studio shoot">
            <Grid tiles={3} />
          </Post>
          <Divider />
          <Post time="18h ago" caption="Quick tip: reset your breath before a hard set">
            <div className="flex justify-center">
              <div className="relative flex h-[440px] w-[248px] items-center justify-center rounded-[16px] bg-site-media">
                <Icon name="Play" size={18} className="text-white" />
                <span className="absolute right-[11px] bottom-[11px] rounded-[7px] bg-black/55 px-[9px] py-1 text-xs leading-4 font-semibold text-white">
                  0:48
                </span>
              </div>
            </div>
          </Post>
          <Divider />
          <Post time="20h ago" badge={{ label: 'New Post', className: 'bg-site-new-bg text-site-new' }}>
            <p className="text-base leading-[21px] font-medium">“Zone 2 cardio this week — who&apos;s in?”</p>
          </Post>
          <Divider />
          <Post
            time="2 days ago"
            badge={{ label: 'PPV', icon: true, className: 'bg-site-ppv-bg text-error-strong' }}
            caption="Which workout style should I cover next week?"
          >
            <div className="relative flex h-[310px] items-center justify-center overflow-hidden rounded-[16px] bg-site-media">
              <div className="absolute inset-0 bg-black/42" />
              <div className="relative flex flex-col items-center gap-2.5">
                <Icon name="Lock" size={24} className="text-white" />
                <span className="rounded-[10px] bg-white px-4 py-2.5 text-sm leading-[18px] font-semibold">Unlock · ₹99</span>
              </div>
            </div>
            <Poll label="HIIT" pct={62} />
            <Poll label="Yoga Flow" pct={38} />
          </Post>
          <Divider />
          <Post time="4d ago" caption="Voice note: staying consistent when motivation dips">
            <div className="flex h-[60px] items-center gap-2 rounded-[14px] bg-border-subtle px-[22px]">
              <Icon name="Play" size={14} className="text-text-primary" />
              <div className="ml-3 flex flex-1 items-center gap-[4px]">
                {[3, 11, 15, 14, 7, 8, 14, 15, 11, 3, 11, 15, 14, 7, 8, 14, 15, 11, 4, 11, 15, 14, 7, 8, 14, 15, 11, 4, 12, 15, 13, 7, 8, 14].map(
                  (h, i) => (
                    <span key={i} className="w-[4px] rounded-[1.5px] bg-text-tertiary" style={{ height: h * 1.82 }} />
                  ),
                )}
              </div>
              <span className="text-[13px] font-semibold text-text-secondary">1:12</span>
            </div>
          </Post>
          <Divider />
          <Post time="6d ago" caption="Morning routine flatlay">
            <img src={flatlayImg} alt="" className="h-[280px] w-full rounded-[16px] object-cover" />
          </Post>
        </div>

        {/* Column 3 · Announcements + Subscriptions */}
        <div className="ml-[22px] flex w-[300px] shrink-0 flex-col gap-[26px] pt-5">
          <div className="flex flex-col items-center gap-2">
            <div
              className="relative h-[280px] w-full overflow-hidden rounded-[24px] p-5"
              style={{ backgroundImage: `linear-gradient(180deg, ${accent} 0%, var(--color-site-event-end) 100%)` }}
            >
              <span className="absolute -top-20 left-[160px] size-[220px] rounded-full bg-white/[0.08]" />
              <span className="relative inline-flex items-center gap-1.5 rounded-[8px] bg-white/[0.16] px-2.5 py-[5px] text-[11px] leading-[14px] font-semibold text-white">
                <span className="size-[5px] rounded-full bg-site-live-dot" />
                UPCOMING EVENT
              </span>
              <p className="absolute top-[151px] left-5 text-[20px] leading-[26px] font-semibold text-white">
                Live Q&amp;A: Building a<br />
                Slow Morning Routine
              </p>
              <p className="absolute top-[218px] left-5 text-[13px] leading-[17px] text-white/75">Sun, Aug 24 · 7:00 PM</p>
              <span className="absolute top-[226px] left-5 rounded-[10px] bg-white px-4 py-[9px] text-[13px] leading-[17px] font-semibold text-text-primary">
                Set Reminder
              </span>
            </div>
            <div className="flex gap-1.5">
              <span className="h-[5px] w-4 rounded-full bg-text-primary" />
              <span className="size-[5px] rounded-full bg-border-default" />
              <span className="size-[5px] rounded-full bg-border-default" />
            </div>
          </div>

          <div className="flex flex-col gap-[13px]">
            <div className="flex items-center justify-between">
              <span className="text-lg leading-6 font-semibold">Subscriptions</span>
              <span className="text-[13px] leading-[17px] font-semibold text-ink">View all ›</span>
            </div>
            <Plan name="Community" price="₹199" desc="Community posts & Lives" accent={accent} />
            <Plan name="Inner Circle" price="₹599" desc="Everything + 1:1 access" accent={accent} />
          </div>
        </div>
      </div>

      <footer className="flex items-center justify-between border-t border-border-default px-20 py-8">
        <span className="flex items-center gap-1.5 text-sm font-semibold text-text-secondary">
          <Icon name="Lightning" size={16} /> Powered by Creator-O
        </span>
        <span className="text-sm text-text-tertiary">creators.app/{handle}</span>
      </footer>
    </div>
  )
}

function Post({ time, pinned, badge, caption, children }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-[5px] text-[13px] leading-[17px] text-text-tertiary">
          {pinned && (
            <span className="flex items-center gap-[5px] font-semibold">
              <Icon name="PushPin" size={12} /> Pinned
            </span>
          )}
          <span>{time}</span>
        </div>
        {badge && (
          <span className={`flex items-center gap-1 rounded-[7px] px-[9px] py-1 text-[11px] leading-[14px] font-semibold ${badge.className}`}>
            {badge.icon && <Icon name="Lock" size={11} />}
            {badge.label}
          </span>
        )}
      </div>
      {children}
      {caption && <p className="text-base leading-[21px] font-medium">{caption}</p>}
    </div>
  )
}

function Grid({ tiles, more }) {
  const tile = 'relative flex items-center justify-center bg-site-tile'
  return (
    <div className="flex h-[340px] gap-[2px] overflow-hidden rounded-[16px]">
      <div className={`${tile} w-[319px]`}>
        <Icon name="Image" size={24} className="text-text-primary" />
      </div>
      <div className={`grid flex-1 gap-[2px] ${tiles === 5 ? 'grid-cols-2 grid-rows-2' : 'grid-cols-1 grid-rows-2'}`}>
        {Array.from({ length: tiles - 1 }).map((_, i) => (
          <div key={i} className={tile}>
            <Icon name="Image" size={tiles === 5 ? 20 : 24} className="text-text-primary" />
            {more && i === tiles - 2 && (
              <span className="absolute inset-0 flex items-center justify-center bg-black/60 text-2xl font-semibold text-white">
                {more}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function Poll({ label, pct }) {
  return (
    <div className="relative flex h-10 items-center justify-between overflow-hidden rounded-[10px] bg-border-subtle px-[13px]">
      <span
        className="absolute inset-y-0 left-0 rounded-[10px]"
        style={{ width: `${(pct / 100) * 100}%`, background: 'color-mix(in srgb, var(--accent) 14%, transparent)' }}
      />
      <span className="relative text-sm font-medium">{label}</span>
      <span className="relative text-[13px] font-semibold text-text-secondary">{pct}%</span>
    </div>
  )
}

function Plan({ name, price, desc }) {
  return (
    <div className="flex flex-col gap-2.5 rounded-[16px] border border-border-default bg-surface-base p-5">
      <div className="flex flex-col gap-[5px]">
        <span className="text-base leading-[21px] font-semibold">{name}</span>
        <span className="flex items-baseline gap-0.5">
          <span className="text-[22px] leading-[29px] font-semibold">{price}</span>
          <span className="text-[13px] text-text-tertiary">/mo</span>
        </span>
      </div>
      <span className="text-[13px] leading-[17px] text-text-secondary">{desc}</span>
      <span className="flex h-[49px] items-center justify-center rounded-[8px] bg-[var(--accent)] text-base font-semibold text-white">
        Subscribe
      </span>
    </div>
  )
}

function Divider() {
  return <div className="h-px w-full bg-border-subtle" />
}
