import Icon from '../Icon'

const TONES = { success: 'bg-success', strong: 'bg-success-strong' }

/** Green confirmation toast, centred under the main column. */
export default function Toast({ tone = 'success', action, children }) {
  return (
    <div className="pointer-events-none fixed right-0 bottom-8 left-[266px] z-40 flex justify-center">
      <div role="status" className={`pointer-events-auto flex items-center gap-3 rounded-[12px] px-4 py-3 shadow-toast ${TONES[tone]}`}>
        <Icon name="Check" size={16} className="text-white" />
        <span className="text-[13px] leading-[16.9px] font-medium text-white">{children}</span>
        {action}
      </div>
    </div>
  )
}
