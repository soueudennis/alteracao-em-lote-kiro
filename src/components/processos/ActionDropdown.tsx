import { useRef, useEffect } from 'react'
import { ChevronDown, UserRound, XCircle } from 'lucide-react'
import { BatchAction } from '../../types'
import { Button } from '../ui/Button'

interface ActionDropdownProps {
  isOpen: boolean
  onToggle: () => void
  onSelect: (action: BatchAction) => void
  onClose: () => void
}

export function ActionDropdown({ isOpen, onToggle, onSelect, onClose }: ActionDropdownProps) {
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        onClose()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen, onClose])

  return (
    <div ref={dropdownRef} className="relative">
      <Button
        variant="primary"
        size="md"
        rightIcon={<ChevronDown className="w-4 h-4" />}
        onClick={onToggle}
      >
        Ação em Lote
      </Button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1 w-56 bg-white rounded-md shadow-2 border border-neutral-200 z-50 py-1">
          <button
            className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-neutral-700 hover:bg-neutral-50 transition-colors"
            onClick={() => onSelect('trocar-advogado')}
          >
            <UserRound className="w-4 h-4 text-neutral-500" />
            Trocar advogado responsável
          </button>
          <button
            className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-neutral-700 hover:bg-neutral-50 transition-colors"
            onClick={() => onSelect('encerrar-contrato')}
          >
            <XCircle className="w-4 h-4 text-neutral-500" />
            Encerrar contrato
          </button>
        </div>
      )}
    </div>
  )
}
