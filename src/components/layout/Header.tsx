import { Plus } from 'lucide-react'
import { Button } from '../ui/Button'

export function Header() {
  return (
    <header className="h-16 bg-white border-b border-neutral-200 flex items-center justify-between px-8 flex-shrink-0">
      <div>
        <h1 className="text-lg font-semibold text-neutral-900">Processos</h1>
        <p className="text-sm text-neutral-500">8 processos encontrados</p>
      </div>
      <Button variant="primary" size="md" leftIcon={<Plus className="w-4 h-4" />}>
        Novo processo
      </Button>
    </header>
  )
}
