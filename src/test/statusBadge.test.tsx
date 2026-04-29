import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import * as fc from 'fast-check'
import { StatusBadge } from '../components/processos/StatusBadge'
import { ProcessStatus } from '../types'

describe('Property 10: Mapeamento de Status para Variante de Badge', () => {
  it('StatusBadge renderiza variante correta para qualquer ProcessStatus válido', () => {
    const validStatuses: ProcessStatus[] = [
      'Em andamento',
      'Aguardando prazo',
      'Suspenso',
      'Arquivado',
    ]

    fc.assert(
      fc.property(fc.constantFrom(...validStatuses), status => {
        const { container } = render(<StatusBadge status={status} />)
        const badge = container.firstChild as HTMLElement
        expect(badge).toBeTruthy()

        const variantMap: Record<ProcessStatus, string> = {
          'Em andamento':    'badge-info',
          'Aguardando prazo': 'badge-warning',
          'Suspenso':        'badge-neutral',
          'Arquivado':       'badge-muted',
        }
        expect(badge.className).toContain(variantMap[status])
      }),
      { numRuns: 100 }
    )
  })
})
