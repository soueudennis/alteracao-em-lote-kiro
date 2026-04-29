import { Badge } from '../ui/Badge'
import { ProcessStatus } from '../../types'

interface StatusBadgeProps {
  status: ProcessStatus
}

const statusVariantMap: Record<ProcessStatus, 'info' | 'warning' | 'neutral' | 'muted'> = {
  'Em andamento':    'info',
  'Aguardando prazo': 'warning',
  'Suspenso':        'neutral',
  'Arquivado':       'muted',
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return <Badge variant={statusVariantMap[status]}>{status}</Badge>
}
