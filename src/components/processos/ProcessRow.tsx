import { Processo } from '../../types'
import { Checkbox } from '../ui/Checkbox'
import { StatusBadge } from './StatusBadge'

interface ProcessRowProps {
  processo: Processo
  isSelected: boolean
  onToggle: (id: string) => void
}

export function ProcessRow({ processo, isSelected, onToggle }: ProcessRowProps) {
  return (
    <tr
      className={[
        'border-b border-neutral-200 transition-colors',
        isSelected ? 'bg-primary-10' : 'hover:bg-neutral-50',
      ].join(' ')}
    >
      <td className="px-4 py-3" style={{ width: '40px' }}>
        <Checkbox
          checked={isSelected}
          onChange={() => onToggle(processo.id)}
        />
      </td>
      <td className="px-4 py-3 text-sm text-neutral-900 font-mono" style={{ width: '220px' }}>{processo.id}</td>
      <td className="px-4 py-3 text-sm text-neutral-900" style={{ width: '200px' }}>{processo.parte}</td>
      <td className="px-4 py-3 text-sm text-neutral-600" style={{ width: '180px' }}>{processo.adv}</td>
      <td className="px-4 py-3" style={{ width: '140px' }}>
        <StatusBadge status={processo.status} />
      </td>
      <td className="px-4 py-3 text-sm text-neutral-600" style={{ width: '100px' }}>{processo.data}</td>
    </tr>
  )
}
