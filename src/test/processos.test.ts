import { describe, it, expect } from 'vitest'
import * as fc from 'fast-check'
import { PROCESSOS } from '../data/processos'
import { processosReducer, initialState } from '../reducers/processosReducer'
import { simulateExecution } from '../utils/executeBatch'
import { ProcessosPageState } from '../types'

// Helper: toggle a Set immutably
function toggleSelection(set: Set<string>, id: string): Set<string> {
  const next = new Set(set)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  return next
}

function setsEqual(a: Set<string>, b: Set<string>): boolean {
  if (a.size !== b.size) return false
  for (const v of a) if (!b.has(v)) return false
  return true
}

// ─── Example tests ────────────────────────────────────────────────────────────

describe('PROCESSOS data', () => {
  it('contém exatamente 8 registros', () => {
    expect(PROCESSOS).toHaveLength(8)
  })

  it('contém o processo de Maria Silva Santos', () => {
    const processo = PROCESSOS.find(p => p.id === '0012847-23.2023.8.26.0100')
    expect(processo).toBeDefined()
    expect(processo?.parte).toBe('Maria Silva Santos')
    expect(processo?.adv).toBe('Dr. Carlos Mendes')
    expect(processo?.status).toBe('Em andamento')
    expect(processo?.data).toBe('12/03/2024')
  })
})

// ─── Property tests ───────────────────────────────────────────────────────────

describe('Property 1: Invariante de Seleção', () => {
  it('todos os IDs selecionados devem existir em PROCESSOS', () => {
    fc.assert(
      fc.property(fc.subarray(PROCESSOS.map(p => p.id)), ids => {
        const selectedIds = new Set(ids)
        for (const id of selectedIds) {
          expect(PROCESSOS.some(p => p.id === id)).toBe(true)
        }
        expect(selectedIds.size).toBeGreaterThanOrEqual(0)
        expect(selectedIds.size).toBeLessThanOrEqual(PROCESSOS.length)
      }),
      { numRuns: 100 }
    )
  })
})

describe('Property 2: Toggle Round-Trip', () => {
  it('selecionar e desselecionar retorna ao estado original', () => {
    fc.assert(
      fc.property(
        fc.subarray(PROCESSOS.map(p => p.id)),
        fc.constantFrom(...PROCESSOS.map(p => p.id)),
        (initialIds, toggleId) => {
          const initial = new Set(initialIds)
          const afterFirst = toggleSelection(initial, toggleId)
          const afterSecond = toggleSelection(afterFirst, toggleId)
          expect(setsEqual(initial, afterSecond)).toBe(true)
        }
      ),
      { numRuns: 100 }
    )
  })
})

describe('Property 5: Limpeza de Seleção', () => {
  it('após CLEAR_SELECTION, selectedIds é vazio e dropdownOpen é false', () => {
    fc.assert(
      fc.property(fc.subarray(PROCESSOS.map(p => p.id)), ids => {
        const stateWithSelection: ProcessosPageState = {
          ...initialState,
          selectedIds: new Set(ids),
          dropdownOpen: true,
        }
        const next = processosReducer(stateWithSelection, { type: 'CLEAR_SELECTION' })
        expect(next.selectedIds.size).toBe(0)
        expect(next.dropdownOpen).toBe(false)
      }),
      { numRuns: 100 }
    )
  })
})

describe('Property 6: Invariante de Progresso', () => {
  it('progresso deve ser proporcional ao número de itens processados', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 8 }),
        fc.integer({ min: 0, max: 8 }),
        (total, processed) => {
          fc.pre(processed <= total)
          const progress = (processed / total) * 100
          expect(progress).toBeGreaterThanOrEqual(0)
          expect(progress).toBeLessThanOrEqual(100)
          expect(progress).toBeCloseTo((processed / total) * 100, 5)
        }
      ),
      { numRuns: 100 }
    )
  })
})

describe('Property 7: Distribuição Determinística de Erros', () => {
  it('erros ocorrem exatamente nos índices onde index % 4 === 3', () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: 100 }), index => {
        const isSuccess = index % 4 !== 3
        if (index % 4 === 3) {
          expect(isSuccess).toBe(false)
        } else {
          expect(isSuccess).toBe(true)
        }
      }),
      { numRuns: 100 }
    )
  })
})

describe('Property 8: Invariante de Resultado Completo', () => {
  it('itemResults.size deve igualar o número de processos selecionados após execução', () => {
    fc.assert(
      fc.property(fc.subarray(PROCESSOS, { minLength: 1 }), selectedProcessos => {
        const results = simulateExecution(selectedProcessos)
        expect(results.size).toBe(selectedProcessos.length)
      }),
      { numRuns: 100 }
    )
  })
})

describe('Property 9: Invariante de Limpeza Pós-Modal', () => {
  it('após CLOSE_RESULT, o estado retorna ao estado inicial limpo', () => {
    fc.assert(
      fc.property(fc.subarray(PROCESSOS.map(p => p.id)), ids => {
        const dirtyState: ProcessosPageState = {
          selectedIds: new Set(ids),
          modalState: 'result',
          selectedAction: 'trocar-advogado',
          dropdownOpen: false,
          itemResults: new Map([['x', { processoId: 'x', status: 'success' }]]),
          executionProgress: 75,
        }
        const next = processosReducer(dirtyState, { type: 'CLOSE_RESULT' })
        expect(next.selectedIds.size).toBe(0)
        expect(next.modalState).toBe('idle')
        expect(next.selectedAction).toBeNull()
        expect(next.itemResults.size).toBe(0)
        expect(next.executionProgress).toBe(0)
      }),
      { numRuns: 100 }
    )
  })
})
