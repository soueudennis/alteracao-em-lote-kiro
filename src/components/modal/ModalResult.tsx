import { CheckCircle2, XCircle } from 'lucide-react'
import { Processo, ItemResult } from '../../types'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'

interface ModalResultProps {
  selectedProcessos: Processo[]
  itemResults: Map<string, ItemResult>
  onClose: () => void
}

export function ModalResult({ selectedProcessos, itemResults, onClose }: ModalResultProps) {
  const successCount = [...itemResults.values()].filter(r => r.status === 'success').length
  const errorCount = [...itemResults.values()].filter(r => r.status === 'error').length

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
    >
      <div className="bg-white rounded-xl shadow-3 w-[560px] max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-3 px-6 py-4 border-b border-neutral-200">
          <CheckCircle2 className="w-5 h-5 text-success-600 flex-shrink-0" />
          <h2 className="text-base font-semibold text-neutral-900">Operação concluída</h2>
        </div>

        {/* Body */}
        <div className="px-6 py-4 flex-1 overflow-y-auto">
          {/* Summary badges */}
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="success">{successCount} com sucesso</Badge>
            {errorCount > 0 && (
              <Badge variant="error">{errorCount} com erro</Badge>
            )}
          </div>

          {/* Process list */}
          <ul className="space-y-3">
            {selectedProcessos.map(p => {
              const result = itemResults.get(p.id)
              const isError = result?.status === 'error'
              return (
                <li key={p.id} className="flex items-start gap-3 text-sm">
                  <div className="w-5 flex-shrink-0 flex items-center justify-center mt-0.5">
                    {isError ? (
                      <XCircle className="w-4 h-4 text-error-600" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-success-600" />
                    )}
                  </div>
                  <div>
                    <div>
                      <span className="font-mono text-xs text-neutral-500">{p.id}</span>
                      <span className="ml-2 text-neutral-800">{p.parte}</span>
                    </div>
                    {isError && result?.errorMessage && (
                      <p className="text-error-600 mt-0.5" style={{ fontSize: '12px' }}>
                        {result.errorMessage}
                      </p>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end px-6 py-4 border-t border-neutral-200">
          <Button variant="primary" size="md" onClick={onClose}>
            Fechar
          </Button>
        </div>
      </div>
    </div>
  )
}
