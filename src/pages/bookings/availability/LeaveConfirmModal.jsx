import { ActionButton, Modal } from '../../../components/dashboard'

/** C41 — shown when leaving Availability (any link, or browser back) with unsaved changes. */
export default function LeaveConfirmModal({ onDiscard, onSave, onKeepEditing }) {
  return (
    <Modal width={440} onClose={onKeepEditing} label="Save changes to availability?">
      <div className="flex flex-col gap-3.5 p-6">
        <h2 className="text-lg leading-[23.4px] font-semibold text-ink-strong">Save changes to availability?</h2>
        <p className="text-sm leading-[21px] text-text-secondary">You changed your weekly hours. If you leave now, these changes won’t be saved.</p>
        <div className="flex gap-2.5">
          <ActionButton className="flex-1" onClick={onDiscard}>
            Discard
          </ActionButton>
          <ActionButton variant="primary" className="flex-1" onClick={onSave}>
            Save and leave
          </ActionButton>
        </div>
        <button
          type="button"
          onClick={onKeepEditing}
          className="cursor-pointer text-center text-[13px] leading-[16.9px] font-semibold text-text-primary hover:underline"
        >
          Keep editing
        </button>
      </div>
    </Modal>
  )
}
