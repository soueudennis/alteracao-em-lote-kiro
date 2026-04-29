import { Loader2, CheckCircle2, XCircle } from 'lucide-react'
import { Processo, ItemResult } from '../../types'
import { Button } from '../ui/Button'

interface ModalExecutionProps {
  selectedProcessos: Processo[]
  itemResults: Map<string, ItemResult>
  executionProgress: number
}

export function ModalExecution({
  selectedProcessos,
  itemResults,
  executionProgress,
}: ModalExecutionProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
    >
      <div className="bg-white rounded-xl shadow-3 w-[560px] max-h-[90vh] flex flex-col overflow-hidden">
        {/* Progress bar */}
        <div className="h-1 bg-neutral-200">
          <div
            className="h-1 bg-primary transition-all duration-300"
            style={{ width: `${executionProgress}%` }}
          />
        </div>

        {/* Header */}
        <div className="flex items-center gap-3 px-6 py-4 border-b border-neutral-200">
          <Loader2 className="w-5 h-5 text-primary animate-spin flex-shrink-0" />
          <h2 className="text-base font-semibold text-neutral-900">Processando...</h2>
        </div>

        {/* Body */}
        <div className="px-6 py-4 flex-1 overflow-y-auto">
          <ul className="space-y-3">
            {selectedProcessos.map(p => {
              const result = itemResults.get(p.id)
              return (
                <li key={p.id} className="flex items-center gap-3 text-sm">
                  <div className="w-5 flex-shrink-0 flex items-center justify-center">
                    {!result || result.status === 'pending' ? (
                      <span className="w-2 h-2 rounded-full bg-neutral-300" />
                    ) : result.status === 'processing' ? (
                      <Loader2 className="w-4 h-4 text-primary animate-spin" />
                    ) : result.status === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 text-success-600" />
                    ) : (
                      <XCircle className="w-4 h-4 text-error-600" />
                    )}
                  </div>
                  <div>
                    <span className="font-mono text-xs text-neutral-500">{p.id}</span>
                    <span className="ml-2 text-neutral-800">{p.parte}</span>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-neutral-200">
          <Button variant="outline" size="md" disabled>
            Cancelar
          </Button>
          <Button variant="primary" size="md" disabled>
            Confirmar
          </Button>
        </div>
      </div>
    </div>
  )
}
