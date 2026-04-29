export type ProcessStatus = 'Em andamento' | 'Aguardando prazo' | 'Suspenso' | 'Arquivado'

export type BatchAction = 'trocar-advogado' | 'encerrar-contrato'

export type ModalState = 'idle' | 'confirmation' | 'executing' | 'result'

export type ItemExecutionStatus = 'pending' | 'processing' | 'success' | 'error'

export interface Processo {
  id: string
  parte: string
  adv: string
  status: ProcessStatus
  data: string
}

export interface ItemResult {
  processoId: string
  status: ItemExecutionStatus
  errorMessage?: string
}

export interface ProcessosPageState {
  selectedIds: Set<string>
  modalState: ModalState
  selectedAction: BatchAction | null
  dropdownOpen: boolean
  itemResults: Map<string, ItemResult>
  executionProgress: number
}

export type ProcessosAction =
  | { type: 'TOGGLE_SELECT'; id: string }
  | { type: 'TOGGLE_ALL'; ids: string[] }
  | { type: 'CLEAR_SELECTION' }
  | { type: 'OPEN_DROPDOWN' }
  | { type: 'CLOSE_DROPDOWN' }
  | { type: 'SELECT_ACTION'; action: BatchAction }
  | { type: 'CANCEL_MODAL' }
  | { type: 'START_EXECUTION' }
  | { type: 'SET_ITEM_STATUS'; processoId: string; status: ItemExecutionStatus; errorMessage?: string }
  | { type: 'UPDATE_PROGRESS'; progress: number }
  | { type: 'COMPLETE_EXECUTION' }
  | { type: 'CLOSE_RESULT' }
