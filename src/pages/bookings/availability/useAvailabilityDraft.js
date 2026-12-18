import { useMemo, useReducer } from 'react'
import { DEFAULT_BLOCK, RULE_DEFAULTS } from './data'

const byStart = (a, b) => a[0] - b[0]

function reducer(state, action) {
  const { draft } = state
  const setDraft = (patch) => ({ ...state, draft: { ...draft, ...patch } })
  const setDay = (day, patch) => setDraft({ hours: { ...draft.hours, [day]: { ...draft.hours[day], ...patch } } })

  switch (action.type) {
    case 'toggleDay': {
      const { blocks } = draft.hours[action.day]
      return setDay(action.day, { on: action.on, blocks: action.on && !blocks.length ? [DEFAULT_BLOCK] : blocks })
    }
    case 'addBlock':
      return setDay(action.day, { blocks: [...draft.hours[action.day].blocks, action.block].sort(byStart) })
    case 'removeBlock':
      return setDay(action.day, { blocks: draft.hours[action.day].blocks.filter((_, i) => i !== action.index) })
    case 'copyHours': {
      const hours = { ...draft.hours }
      const source = draft.hours[action.from].blocks
      action.to.forEach((day) => (hours[day] = { on: true, blocks: source.map((b) => [...b]) }))
      return setDraft({ hours })
    }
    case 'setRule':
      return setDraft({ rules: { ...draft.rules, [action.key]: action.value } })
    case 'resetRules':
      return setDraft({ rules: RULE_DEFAULTS })
    case 'setTimezone':
      return setDraft({ tz: action.tz })
    case 'addUnavailable':
      return setDraft({ off: [...draft.off, { ...action.entry, id: Date.now() }].sort((a, b) => a.start - b.start) })
    case 'removeUnavailable':
      return setDraft({ off: draft.off.filter((o) => o.id !== action.id) })
    case 'markSaved':
      return { ...state, saved: action.draft }
    default:
      throw new Error(`Unknown availability action: ${action.type}`)
  }
}

/** Editable copy of the creator's availability, plus whether it differs from the last save. */
export function useAvailabilityDraft(initial) {
  const [state, dispatch] = useReducer(reducer, { draft: initial, saved: initial })
  const dirty = useMemo(() => JSON.stringify(state.draft) !== JSON.stringify(state.saved), [state])
  return { draft: state.draft, dirty, dispatch }
}
