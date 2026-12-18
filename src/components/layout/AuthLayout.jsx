import landingBg from '../../assets/landing-bg.png'

/** Height of the 3b "Enter your password" card; the recovery steps line up with its top. */
const PASSWORD_CARD_HEIGHT = 458

/**
 * Full-screen auth backdrop: the lo-fi landing page with a frosted white overlay.
 * `overlay="light"` is used on 3a (80% white, 2px blur); the other steps use
 * `overlay="frosted"` (50% white, 9.3px blur).
 *
 * Cards are centred. `pinToPasswordCard` instead pins the card's top edge where
 * the centred 3b password card's top sits: the 3b-recovery frames keep that top
 * (y 251 in a 960 frame), so the card doesn't jump between those steps.
 */
export function AuthLayout({ overlay = 'frosted', pinToPasswordCard = false, children }) {
  const pinned = pinToPasswordCard ? { paddingTop: `max(48px, calc((100vh - ${PASSWORD_CARD_HEIGHT}px) / 2))` } : undefined
  return (
    <div className="relative min-h-full w-full overflow-hidden bg-white">
      <img src={landingBg} alt="" className="pointer-events-none absolute inset-0 size-full object-cover object-top" />
      <div
        className={
          overlay === 'light'
            ? 'absolute inset-0 bg-overlay-light backdrop-blur-[2px]'
            : 'absolute inset-0 bg-overlay-frosted backdrop-blur-[9.3px]'
        }
      />
      <div
        className={`relative flex min-h-screen justify-center px-4 py-12 ${pinToPasswordCard ? 'items-start' : 'items-center'}`}
        style={pinned}
      >
        {children}
      </div>
    </div>
  )
}

/** 560px auth card: white, 1px border, 24px radius, Elevation/MD. */
export function AuthCard({ as: Tag = 'div', className = '', children, ...props }) {
  return (
    <Tag
      className={`flex w-[560px] max-w-full flex-col items-start overflow-clip rounded-[24px] border border-border-default bg-surface-raised shadow-md ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
