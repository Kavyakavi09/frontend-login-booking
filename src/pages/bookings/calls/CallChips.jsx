import { Chip } from '../../../components/dashboard'

/** "Video · 30 min" on a white pill. */
export function TypeChip({ type, mins }) {
  return (
    <Chip tone="white" icon={type === 'Video' ? 'VideoCamera' : 'Phone'} iconSize={12}>
      {type} · {mins} min
    </Chip>
  )
}

/** Orange "Respond in 22h" deadline pill. */
export function RespondChip({ children }) {
  return (
    <Chip tone="warning" icon="Clock">
      {children}
    </Chip>
  )
}
