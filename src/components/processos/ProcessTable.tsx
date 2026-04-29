import { Processo } from '../../types'
import { Checkbox } from '../ui/Checkbox'
import { ProcessRow } from './ProcessRow'

interface ProcessTableProps {
  processos: Processo[]
  selectedIds: Set<string>
  onToggleSelect: (id: string) => void
  onToggleAll: (checked: boolean) => void
}

export function ProcessTable({
  processos,
  selectedIds,
  onToggleSelect,
  onToggleAll,
}: ProcessTableProps) {
  const allSelected = processos.length > 0 && processos.every(p => selectedIds.has(p.id))
  const someSelected = processos.some(p => selectedIds.has(p.id)) && !allSelected

  return (
    <div className="bg-white rounded-lg shadow-1 overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-neutral-200 bg-neutral-50">
            <th className="px-4 py-3" style={{ width: '40px' }}>
              <Checkbox
                checked={allSelected}
                indeterminate={someSelected}
                onChange={onToggleAll}
              />
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider" style={{ width: '220px' }}>
              Nº Processo
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider" style={{ width: '200px' }}>
              Parte
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider" style={{ width: '180px' }}>
              Advogado
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider" style={{ width: '140px' }}>
              Status
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider" style={{ width: '100px' }}>
              Data
            </th>
          </tr>
        </thead>
        <tbody>
          {processos.map(processo => (
            <ProcessRow
              key={processo.id}
              processo={processo}
              isSelected={selectedIds.has(processo.id)}
              onToggle={onToggleSelect}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}
