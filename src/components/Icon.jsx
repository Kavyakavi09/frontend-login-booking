// Phosphor icons exported from the Figma file. Rendered as CSS masks so the
// colour follows `currentColor` (set it with a text-* class).
const files = import.meta.glob('../assets/icons/*.svg', { eager: true, query: '?url', import: 'default' })
const icons = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace('.svg', ''), url]),
)

export default function Icon({ name, size = 16, className = '', style }) {
  const url = icons[name]
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{
        width: size,
        height: size,
        WebkitMaskImage: `url("${url}")`,
        maskImage: `url("${url}")`,
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        ...style,
      }}
    />
  )
}
