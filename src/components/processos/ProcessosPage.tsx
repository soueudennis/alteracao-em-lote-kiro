import { useReducer } from 'react'
import { PROCESSOS } from '../../data/processos'
import { processosReducer, initialState } from '../../reducers/processosReducer'
import { executeBatch } from '../../utils/executeBatch'
import { ProcessTable } from './ProcessTable'
import { SelectionBar } from './SelectionBar'
import { BatchActionModal } from '../modal/BatchActionModal'

export function ProcessosPage() {
  const [state, dispatch] = useReducer(processosReducer, initialState)

  const selectedProcessos = PROCESSOS.filter(p => state.selectedIds.has(p.id))

  const handleConfirm = () => {
    if (!state.selectedAction) return
    executeBatch(selectedProcessos, state.selectedAction, dispatch)
  }

  return (
    <div>
      {state.selectedIds.size > 0 && (
        <SelectionBar
          count={state.selectedIds.size}
          onClear={() => dispatch({ type: 'CLEAR_SELECTION' })}
          dropdownOpen={state.dropdownOpen}
          onDropdownToggle={() =>
            dispatch({ type: state.dropdownOpen ? 'CLOSE_DROPDOWN' : 'OPEN_DROPDOWN' })
          }
          onDropdownClose={() => dispatch({ type: 'CLOSE_DROPDOWN' })}
          onActionSelect={action => dispatch({ type: 'SELECT_ACTION', action })}
        />
      )}

      <ProcessTable
        processos={PROCESSOS}
        selectedIds={state.selectedIds}
        onToggleSelect={id => dispatch({ type: 'TOGGLE_SELECT', id })}
        onToggleAll={() =>
          dispatch({ type: 'TOGGLE_ALL', ids: PROCESSOS.map(p => p.id) })
        }
      />

      <BatchActionModal
        modalState={state.modalState}
        selectedProcessos={selectedProcessos}
        selectedAction={state.selectedAction}
        itemResults={state.itemResults}
        executionProgress={state.executionProgress}
        onConfirm={handleConfirm}
        onCancel={() => dispatch({ type: 'CANCEL_MODAL' })}
        onClose={() => dispatch({ type: 'CLOSE_RESULT' })}
      />
    </div>
  )
}
