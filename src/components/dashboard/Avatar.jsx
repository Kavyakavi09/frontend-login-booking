const TONES = {
  light: 'bg-chip font-geist text-text-primary',
  dark: 'bg-surface-dark-raised font-geist text-white',
  account: 'bg-avatar-dark font-manrope leading-[16.4px] tracking-[0.12px] text-white',
}

/** Circular avatar: a photo when `src` is given, otherwise initials. */
export default function Avatar({ initials, src, size = 24, tone = 'light', className = '' }) {
  if (src) {
    return <img src={src} alt="" className={`shrink-0 rounded-full object-cover ${className}`} style={{ width: size, height: size }} />
  }
  const fontSize = tone === 'account' ? 12 : size >= 52 ? 20 : size >= 40 ? 15 : 13
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full font-semibold ${TONES[tone]} ${className}`}
      style={{ width: size, height: size, fontSize }}
    >
      {initials}
    </span>
  )
}
