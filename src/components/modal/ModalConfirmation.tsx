import { AlertCircle } from 'lucide-react'
import { Processo, BatchAction } from '../../types'
import { Button } from '../ui/Button'

interface ModalConfirmationProps {
  selectedProcessos: Processo[]
  selectedAction: BatchAction
  onConfirm: () => void
  onCancel: () => void
}

const actionLabels: Record<BatchAction, string> = {
  'trocar-advogado': 'Trocar advogado responsável',
  'encerrar-contrato': 'Encerrar contrato',
}

export function ModalConfirmation({
  selectedProcessos,
  selectedAction,
  onConfirm,
  onCancel,
}: ModalConfirmationProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
      onMouseDown={onCancel}
    >
      <div
        className="bg-white rounded-xl shadow-3 w-[560px] max-h-[90vh] flex flex-col"
        onMouseDown={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-6 py-4 border-b border-neutral-200">
          <AlertCircle className="w-5 h-5 text-warning-500 flex-shrink-0" />
          <h2 className="text-base font-semibold text-neutral-900">
            {actionLabels[selectedAction]}
          </h2>
        </div>

        {/* Body */}
        <div className="px-6 py-4 flex-1 overflow-y-auto">
          <p className="text-sm text-neutral-600 mb-4">
            Você está prestes a aplicar esta ação em{' '}
            <strong>{selectedProcessos.length}</strong> processos:
          </p>
          <ul className="space-y-2">
            {selectedProcessos.map(p => (
              <li key={p.id} className="flex items-start gap-2 text-sm">
                <span className="font-mono text-neutral-500 text-xs mt-0.5 flex-shrink-0">{p.id}</span>
                <span className="text-neutral-800">{p.parte}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-neutral-200">
          <Button variant="outline" size="md" onClick={onCancel}>
            Cancelar
          </Button>
          <Button variant="primary" size="md" onClick={onConfirm}>
            Confirmar
          </Button>
        </div>
      </div>
    </div>
  )
}
