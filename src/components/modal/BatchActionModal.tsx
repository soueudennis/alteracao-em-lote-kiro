import { ModalState, BatchAction, Processo, ItemResult } from '../../types'
import { ModalConfirmation } from './ModalConfirmation'
import { ModalExecution } from './ModalExecution'
import { ModalResult } from './ModalResult'

interface BatchActionModalProps {
  modalState: ModalState
  selectedProcessos: Processo[]
  selectedAction: BatchAction | null
  itemResults: Map<string, ItemResult>
  executionProgress: number
  onConfirm: () => void
  onCancel: () => void
  onClose: () => void
}

export function BatchActionModal({
  modalState,
  selectedProcessos,
  selectedAction,
  itemResults,
  executionProgress,
  onConfirm,
  onCancel,
  onClose,
}: BatchActionModalProps) {
  if (modalState === 'idle') return null

  if (modalState === 'confirmation' && selectedAction) {
    return (
      <ModalConfirmation
        selectedProcessos={selectedProcessos}
        selectedAction={selectedAction}
        onConfirm={onConfirm}
        onCancel={onCancel}
      />
    )
  }

  if (modalState === 'executing') {
    return (
      <ModalExecution
        selectedProcessos={selectedProcessos}
        itemResults={itemResults}
        executionProgress={executionProgress}
      />
    )
  }

  if (modalState === 'result') {
    return (
      <ModalResult
        selectedProcessos={selectedProcessos}
        itemResults={itemResults}
        onClose={onClose}
      />
    )
  }

  return null
}
