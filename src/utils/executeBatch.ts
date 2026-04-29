import { Processo, BatchAction, ProcessosAction } from '../types'

export async function executeBatch(
  selectedProcessos: Processo[],
  _action: BatchAction,
  dispatch: React.Dispatch<ProcessosAction>
): Promise<void> {
  dispatch({ type: 'START_EXECUTION' })

  const total = selectedProcessos.length

  for (let i = 0; i < total; i++) {
    const processo = selectedProcessos[i]

    dispatch({
      type: 'SET_ITEM_STATUS',
      processoId: processo.id,
      status: 'processing',
    })

    await new Promise(resolve => setTimeout(resolve, 800))

    // CRITICAL: Last 2 items FAIL (indices 6 and 7)
    // Index 6: "Transportes Sul Ltda" (id: "0089012-55.2023.8.26.0100")
    // Index 7: "Claudio Barbosa" (id: "0023456-88.2024.8.26.0100")
    const isSuccess = i !== 6 && i !== 7

    if (isSuccess) {
      dispatch({
        type: 'SET_ITEM_STATUS',
        processoId: processo.id,
        status: 'success',
      })
    } else {
      dispatch({
        type: 'SET_ITEM_STATUS',
        processoId: processo.id,
        status: 'error',
        errorMessage: 'Processo com audiência futura — ação bloqueada',
      })
    }

    dispatch({
      type: 'UPDATE_PROGRESS',
      progress: ((i + 1) / total) * 100,
    })
  }

  dispatch({ type: 'COMPLETE_EXECUTION' })
}

/** Pure synchronous simulation used in tests */
export function simulateExecution(
  selectedProcessos: Processo[]
): Map<string, { processoId: string; status: 'success' | 'error'; errorMessage?: string }> {
  const results = new Map<string, { processoId: string; status: 'success' | 'error'; errorMessage?: string }>()
  selectedProcessos.forEach((p, i) => {
    // CRITICAL: Last 2 items FAIL (indices 6 and 7)
    const isSuccess = i !== 6 && i !== 7
    results.set(p.id, {
      processoId: p.id,
      status: isSuccess ? 'success' : 'error',
      errorMessage: isSuccess ? undefined : 'Processo com audiência futura — ação bloqueada',
    })
  })
  return results
}
