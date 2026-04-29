import { BatchAction } from '../../types'
import { Button } from '../ui/Button'
import { ActionDropdown } from './ActionDropdown'

interface SelectionBarProps {
  count: number
  onClear: () => void
  dropdownOpen: boolean
  onDropdownToggle: () => void
  onDropdownClose: () => void
  onActionSelect: (action: BatchAction) => void
}

export function SelectionBar({
  count,
  onClear,
  dropdownOpen,
  onDropdownToggle,
  onDropdownClose,
  onActionSelect,
}: SelectionBarProps) {
  if (count === 0) return null

  return (
    <div className="flex items-center justify-between bg-neutral-50 border border-neutral-200 rounded-lg px-4 py-3 mb-4">
      <span className="text-sm font-medium text-neutral-700">
        {count} processos selecionados
      </span>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="md" onClick={onClear}>
          Limpar seleção
        </Button>
        <ActionDropdown
          isOpen={dropdownOpen}
          onToggle={onDropdownToggle}
          onSelect={onActionSelect}
          onClose={onDropdownClose}
        />
      </div>
    </div>
  )
}
