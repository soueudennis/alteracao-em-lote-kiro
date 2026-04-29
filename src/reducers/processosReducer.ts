import { ProcessosPageState, ProcessosAction } from '../types'

export const initialState: ProcessosPageState = {
  selectedIds: new Set<string>(),
  modalState: 'idle',
  selectedAction: null,
  dropdownOpen: false,
  itemResults: new Map(),
  executionProgress: 0,
}

export function processosReducer(
  state: ProcessosPageState,
  action: ProcessosAction
): ProcessosPageState {
  switch (action.type) {
    case 'TOGGLE_SELECT': {
      const next = new Set(state.selectedIds)
      if (next.has(action.id)) next.delete(action.id)
      else next.add(action.id)
      return { ...state, selectedIds: next }
    }
    case 'TOGGLE_ALL': {
      const allSelected = action.ids.every(id => state.selectedIds.has(id))
      return {
        ...state,
        selectedIds: allSelected ? new Set() : new Set(action.ids),
      }
    }
    case 'CLEAR_SELECTION':
      return { ...state, selectedIds: new Set(), dropdownOpen: false }
    case 'OPEN_DROPDOWN':
      return { ...state, dropdownOpen: true }
    case 'CLOSE_DROPDOWN':
      return { ...state, dropdownOpen: false }
    case 'SELECT_ACTION':
      return {
        ...state,
        selectedAction: action.action,
        dropdownOpen: false,
        modalState: 'confirmation',
      }
    case 'CANCEL_MODAL':
      return { ...state, modalState: 'idle', selectedAction: null }
    case 'START_EXECUTION':
      return {
        ...state,
        modalState: 'executing',
        itemResults: new Map(),
        executionProgress: 0,
      }
    case 'SET_ITEM_STATUS': {
      const next = new Map(state.itemResults)
      next.set(action.processoId, {
        processoId: action.processoId,
        status: action.status,
        errorMessage: action.errorMessage,
      })
      return { ...state, itemResults: next }
    }
    case 'UPDATE_PROGRESS':
      return { ...state, executionProgress: action.progress }
    case 'COMPLETE_EXECUTION':
      return { ...state, modalState: 'result' }
    case 'CLOSE_RESULT':
      return {
        ...state,
        modalState: 'idle',
        selectedIds: new Set(),
        selectedAction: null,
        itemResults: new Map(),
        executionProgress: 0,
      }
    default:
      return state
  }
}
