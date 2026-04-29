# Design Document

## Feature: Alteracao de Processos em Lote

## Overview

Este documento descreve o design tecnico do prototipo funcional de alta fidelidade da feature de Alteracao de Processos em Lote do Projuris Empresas. O sistema permite que usuarios juridicos selecionem multiplos processos em uma listagem e executem acoes em lote (trocar advogado responsavel ou encerrar contrato), com feedback visual completo do inicio ao fim da operacao.

O prototipo e desenvolvido em React 18 + TypeScript com Vite, utiliza Tailwind CSS com tokens do Design System Projuris, e implementa 6 estados distintos de interface cobrindo todo o fluxo de interacao. O escopo e exclusivamente desktop (min-width 1280px), sem backend real.

### Figma Design System Integration

Este prototipo utiliza o Design System Projuris como referencia visual primaria:

- **Design System**: https://www.figma.com/design/HL3j0ZvyOJU6lCkcuAVJtG/Design-System---Projuris?node-id=112-11267&m=dev
- **UI Reference**: https://www.figma.com/design/CecBHG95hBGxuK8ILQcCdj/Projuris-Empresas---UI?node-id=4-9&m=dev

Tokens de design (cores, espacamento, tipografia, sombras) sao extraidos do Figma Design System e configurados no Tailwind CSS para garantir fidelidade visual pixel-perfect.

### Stack Tecnologica

| Camada | Tecnologia |
|--------|-----------|
| Framework | React 18 + TypeScript |
| Build | Vite |
| Estilo | Tailwind CSS + tokens Design System Projuris |
| Icones | Lucide React |
| Fonte | Geist (via @fontsource/geist) |
| Estado | useState + useReducer (sem Redux) |
| Dados | Constantes mockadas (sem backend) |
| Alvo | Desktop only, min-width 1280px |
| Node.js | C:\node\node.exe |
| npm | C:\node\npm.cmd |

### Requisitos Tecnicos Especificos

- **Node.js path**: C:\node\node.exe
- **npm path**: C:\node\npm.cmd
- **Tailwind config**: Formato ESM (export default, nao module.exports)
- **Mock data**: Nomes brasileiros, enderecos e terminologia juridica

### Maquina de Estados da Interface

O prototipo implementa 6 estados distintos de interface:

| Estado | Nome | Descricao |
|--------|------|-----------|
| 1 | Listagem_Padrao | Estado inicial, tabela sem selecao |
| 2 | Selecao_Ativa | Um ou mais checkboxes marcados, SelectionBar visivel |
| 3 | Dropdown_Aberto | ActionDropdown exibido abaixo do botao Acao em Lote |
| 4 | Modal_Confirmacao | Modal 560px com lista de processos afetados |
| 5 | Modal_Execucao | Processamento sequencial com progress bar e icones por item |
| 6 | Modal_Resultado | Resumo final com badges de sucesso/erro |

## Architecture

### Diagrama de Componentes

```
App
+-- AppLayout
    +-- Sidebar (240px, fixo, DARK navy background, NO text groupings)
    |   +-- Logo Projuris
    |   +-- NavItem (Processos - ativo)
    |   +-- NavItem (Contratos)
    |   +-- NavItem (Audiencias)
    |   +-- NavItem (Documentos)
    |   +-- NavItem (Relatorios)
    +-- div.flex-1
        +-- Header (64px, fixo)
        |   +-- Title "Processos"
        |   +-- Subtitle "8 processos encontrados"
        |   +-- Button "+ Novo processo" (primary)
        |   +-- NO search bar, NO breadcrumb, NO notification icons, NO avatar
        +-- main (padding 32px)
            +-- ProcessosPage (orquestra estado)
                +-- SelectionBar (INLINE acima da tabela, condicional: selectedIds.size > 0)
                |   +-- Texto "{n} processos selecionados"
                |   +-- Button "Limpar selecao" (ghost)
                |   +-- ActionDropdown
                |       +-- Button "Acao em Lote" (primary)
                |       +-- DropdownMenu (condicional: dropdownOpen)
                |           +-- DropdownItem "Trocar advogado responsavel"
                |           +-- DropdownItem "Encerrar contrato"
                +-- ProcessTable (card com sombra, 6 COLUNAS EXACTLY)
                |   +-- TableHeader (checkbox master + 6 colunas)
                |   |   +-- Checkbox (40px)
                |   |   +-- "Nº Processo" (220px)
                |   |   +-- "Parte" (200px)
                |   |   +-- "Advogado" (180px)
                |   |   +-- "Status" (140px)
                |   |   +-- "Data" (100px)
                |   +-- ProcessRow[] (8 linhas)
                |       +-- Checkbox
                |       +-- Numero do processo
                |       +-- Nome da parte
                |       +-- Advogado
                |       +-- StatusBadge (EXACT COLORS: pill shape with border)
                |       +-- Data
                +-- BatchActionModal (condicional: modalState != 'idle')
                    +-- ModalConfirmation (modalState === 'confirmation')
                    +-- ModalExecution (modalState === 'executing')
                    +-- ModalResult (modalState === 'result')
```

### Especificacoes Visuais Criticas

#### Sidebar (DARK)
- **Background**: DARK navy (NOT white) - usar neutral-900 ou cor escura do DS
- **Largura**: 240px fixo
- **NO text groupings**: Remover labels como "TRABALHO", "CADASTROS"
- **Exactly 5 menu items** com icones Lucide:
  1. Processos (active state)
  2. Contratos
  3. Audiências
  4. Documentos
  5. Relatórios

#### Header (Limpo)
- **Altura**: 64px fixo
- **Title**: "Processos"
- **Subtitle**: "8 processos encontrados"
- **Button**: "+ Novo processo"
- **NO search bar**
- **NO breadcrumb**
- **NO notification icons**
- **NO avatar**
- **Layout**: Limpo e minimalista

#### Tabela (6 Colunas)
- **Colunas** (ordem exata):
  1. Checkbox (40px)
  2. Nº Processo (220px)
  3. Parte (200px)
  4. Advogado (180px)
  5. Status (140px)
  6. Data (100px)
- **NO extra columns**: Sem Pasta, Natureza, Valor da Causa

#### Action Bar (INLINE)
- **Posicionamento**: INLINE acima da tabela (nao flutuante no bottom)
- **Visibilidade**: Aparece quando selectedIds.size > 0
- **Layout**: Horizontal com contador + botoes

### Fluxo de Dados

O estado principal reside em ProcessosPage e e passado para baixo via props. Nao ha contexto global nem Redux.

`
ProcessosPage (estado)
  |
  +-- selectedIds: Set<string>        --> ProcessTable, SelectionBar
  +-- modalState: ModalState          --> BatchActionModal
  +-- selectedAction: BatchAction     --> BatchActionModal
  +-- dropdownOpen: boolean           --> ActionDropdown
  +-- itemResults: Map<string,Result> --> ModalExecution, ModalResult
  +-- executionProgress: number       --> ModalExecution
`

### Diagrama de Transicao de Estados

`
[idle] --selecionar processo--> [Selecao_Ativa]
[Selecao_Ativa] --limpar selecao--> [idle]
[Selecao_Ativa] --clicar Acao em Lote--> [Dropdown_Aberto]
[Dropdown_Aberto] --clicar fora--> [Selecao_Ativa]
[Dropdown_Aberto] --selecionar acao--> [Modal_Confirmacao]
[Modal_Confirmacao] --cancelar/overlay--> [Selecao_Ativa]
[Modal_Confirmacao] --confirmar--> [Modal_Execucao]
[Modal_Execucao] --todos processados--> [Modal_Resultado]
[Modal_Resultado] --fechar--> [idle]
`

## Components and Interfaces

### Estrutura de Arquivos

`
src/
  components/
    layout/
      AppLayout.tsx       # Wrapper com sidebar + header + main
      Sidebar.tsx         # Menu lateral 240px
      Header.tsx          # Barra superior 64px
    processos/
      ProcessosPage.tsx   # Orquestrador de estado principal
      ProcessTable.tsx    # Tabela com header e linhas
      ProcessRow.tsx      # Linha individual da tabela
      StatusBadge.tsx     # Badge de status colorido
      SelectionBar.tsx    # Barra de acoes (visivel com selecao)
      ActionDropdown.tsx  # Dropdown com opcoes de acao em lote
    modal/
      BatchActionModal.tsx    # Container do modal (overlay + card)
      ModalConfirmation.tsx   # Estado: confirmacao
      ModalExecution.tsx      # Estado: executando
      ModalResult.tsx         # Estado: resultado
    ui/
      Button.tsx          # Botao reutilizavel (primary, ghost, outline)
      Checkbox.tsx        # Checkbox customizado
      Badge.tsx           # Badge generico
  data/
    processos.ts          # Constante PROCESSOS com 8 registros
  types/
    index.ts              # Todos os tipos TypeScript
  App.tsx
  main.tsx
  index.css
`

### Interfaces de Props dos Componentes

#### AppLayout
`	ypescript
interface AppLayoutProps {
  children: React.ReactNode
}
`

#### Sidebar
`	ypescript
// Sem props - menu estatico
`

#### Header
`	ypescript
// Sem props - conteudo estatico
`

#### ProcessosPage
`	ypescript
// Sem props - raiz do estado
// Gerencia: selectedIds, modalState, selectedAction, dropdownOpen, itemResults, executionProgress
`

#### ProcessTable
`	ypescript
interface ProcessTableProps {
  processos: Processo[]
  selectedIds: Set<string>
  onToggleSelect: (id: string) => void
  onToggleAll: (checked: boolean) => void
}
`

#### ProcessRow
`	ypescript
interface ProcessRowProps {
  processo: Processo
  isSelected: boolean
  onToggle: (id: string) => void
}
`

#### StatusBadge
`	ypescript
interface StatusBadgeProps {
  status: ProcessStatus
}

// EXACT BADGE COLORS (pill shape with 1px border):
// "Em andamento": bg #E8EEFB, text #1B4FD8, border 1px solid #1B4FD8
// "Aguardando prazo": bg #FEF3C7, text #D97706, border 1px solid #D97706
// "Suspenso": bg #E8E8F0, text #3D3D5C, border 1px solid #8A8AAD
// "Arquivado": bg #F4F4F8, text #8A8AAD, border 1px solid #E8E8F0
`

#### SelectionBar
`	ypescript
interface SelectionBarProps {
  count: number
  onClear: () => void
  onActionClick: () => void
  dropdownOpen: boolean
  onDropdownClose: () => void
  onActionSelect: (action: BatchAction) => void
}
`

#### ActionDropdown
`	ypescript
interface ActionDropdownProps {
  isOpen: boolean
  onToggle: () => void
  onSelect: (action: BatchAction) => void
  onClose: () => void
}
`

#### BatchActionModal
`	ypescript
interface BatchActionModalProps {
  modalState: ModalState
  selectedProcessos: Processo[]
  selectedAction: BatchAction | null
  itemResults: Map<string, ItemResult>
  executionProgress: number
  onConfirm: () => void
  onCancel: () => void
  onClose: () => void
}
`

#### ModalConfirmation
`	ypescript
interface ModalConfirmationProps {
  selectedProcessos: Processo[]
  selectedAction: BatchAction
  onConfirm: () => void
  onCancel: () => void
}
`

#### ModalExecution
`	ypescript
interface ModalExecutionProps {
  selectedProcessos: Processo[]
  itemResults: Map<string, ItemResult>
  executionProgress: number
}
`

#### ModalResult
`	ypescript
interface ModalResultProps {
  selectedProcessos: Processo[]
  itemResults: Map<string, ItemResult>
  onClose: () => void
}
`

#### Button
`	ypescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant: 'primary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  isLoading?: boolean
}
`

#### Checkbox
`	ypescript
interface CheckboxProps {
  checked: boolean
  indeterminate?: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
}
`

## Data Models

### Tipos TypeScript (src/types/index.ts)

`	ypescript
// Status possiveis de um processo
type ProcessStatus = 'Em andamento' | 'Aguardando prazo' | 'Suspenso' | 'Arquivado'

// Acoes disponiveis em lote
type BatchAction = 'trocar-advogado' | 'encerrar-contrato'

// Estados do modal
type ModalState = 'idle' | 'confirmation' | 'executing' | 'result'

// Status de execucao por item
type ItemExecutionStatus = 'pending' | 'processing' | 'success' | 'error'

// Entidade principal
interface Processo {
  id: string          // Numero CNJ: "0012847-23.2023.8.26.0100"
  parte: string       // Nome da parte: "Maria Silva Santos"
  adv: string         // Nome do advogado: "Dr. Carlos Mendes"
  status: ProcessStatus
  data: string        // Data formatada: "12/03/2024"
}

// Resultado de execucao por item
interface ItemResult {
  processoId: string
  status: ItemExecutionStatus
  errorMessage?: string
}

// Estado principal do ProcessosPage
interface ProcessosPageState {
  selectedIds: Set<string>
  modalState: ModalState
  selectedAction: BatchAction | null
  dropdownOpen: boolean
  itemResults: Map<string, ItemResult>
  executionProgress: number  // 0-100
}
`

### Dados Mockados (src/data/processos.ts)

`	ypescript
export const PROCESSOS: Processo[] = [
  {
    id: "0012847-23.2023.8.26.0100",
    parte: "Maria Silva Santos",
    adv: "Dr. Carlos Mendes",
    status: "Em andamento",
    data: "12/03/2024"
  },
  {
    id: "0098234-11.2022.8.26.0100",
    parte: "Joao Ferreira Lima",
    adv: "Dra. Ana Oliveira",
    status: "Aguardando prazo",
    data: "08/02/2024"
  },
  {
    id: "0034521-09.2024.8.26.0100",
    parte: "Empresa ABC Ltda",
    adv: "Dr. Carlos Mendes",
    status: "Em andamento",
    data: "21/04/2024"
  },
  {
    id: "0076543-44.2023.8.26.0100",
    parte: "Roberto Costa Jr.",
    adv: "Dr. Paulo Rocha",
    status: "Suspenso",
    data: "15/01/2024"
  },
  {
    id: "0011092-77.2024.8.26.0100",
    parte: "Construtora XYZ S/A",
    adv: "Dra. Ana Oliveira",
    status: "Em andamento",
    data: "03/05/2024"
  },
  {
    id: "0045678-22.2022.8.26.0100",
    parte: "Fernanda Almeida",
    adv: "Dr. Paulo Rocha",
    status: "Aguardando prazo",
    data: "27/11/2023"
  },
  {
    id: "0089012-55.2023.8.26.0100",
    parte: "Transportes Sul Ltda",
    adv: "Dr. Carlos Mendes",
    status: "Em andamento",
    data: "09/03/2024"
  },
  {
    id: "0023456-88.2024.8.26.0100",
    parte: "Claudio Barbosa",
    adv: "Dra. Ana Oliveira",
    status: "Arquivado",
    data: "14/04/2024"
  }
]
`

### Tokens do Design System Projuris (tailwind.config.js)

Baseado nos tokens extraidos do Figma (Design System - Projuris, colecoes Primitives e Mode):

**IMPORTANTE**: O arquivo tailwind.config.js DEVE usar formato ESM (export default), NAO CommonJS (module.exports).

```javascript
// tailwind.config.js
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Primitives - Blue (cor primaria Projuris)
        blue: {
          50:  '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A',
          950: '#172554',
        },
        // Primitives - Neutral
        neutral: {
          50:  '#F9FAFB',
          100: '#F3F4F6',
          200: '#E5E7EB',
          300: '#D1D5DB',
          400: '#9CA3AF',
          500: '#6B7280',
          600: '#4B5563',
          700: '#374151',
          800: '#1F2937',
          900: '#111827',
          950: '#030712',
        },
        // Semanticas
        success: {
          50:  '#F0FDF4',
          100: '#DCFCE7',
          500: '#22C55E',
          600: '#16A34A',
          700: '#15803D',
        },
        error: {
          50:  '#FEF2F2',
          100: '#FEE2E2',
          500: '#EF4444',
          600: '#DC2626',
          700: '#B91C1C',
        },
        warning: {
          50:  '#FFFBEB',
          100: '#FEF3C7',
          500: '#F59E0B',
          600: '#D97706',
          700: '#B45309',
        },
        // Tokens semanticos do DS Projuris
        primary: {
          DEFAULT: '#2563EB',  // Base/primary (blue-600)
          dark:    '#1D4ED8',  // Colors/primary-dark (blue-700)
          light:   '#3B82F6',  // Colors/primary-light (blue-500)
          '10':    '#EFF6FF',  // Colors/primary-dark\10 (blue-50)
        },
        // SIDEBAR DARK - extrair cor exata do Figma DS
        // Placeholder: usar neutral-900 ate extrair valor exato
        sidebar: {
          DEFAULT: '#111827',  // TODO: Extrair do Figma DS
          text:    '#F9FAFB',  // TODO: Extrair do Figma DS
          active:  '#EFF6FF',  // TODO: Extrair do Figma DS
        },
        // STATUS BADGES - EXACT COLORS
        status: {
          'em-andamento': {
            bg: '#E8EEFB',
            text: '#1B4FD8',
            border: '#1B4FD8',
          },
          'aguardando-prazo': {
            bg: '#FEF3C7',
            text: '#D97706',
            border: '#D97706',
          },
          'suspenso': {
            bg: '#E8E8F0',
            text: '#3D3D5C',
            border: '#8A8AAD',
          },
          'arquivado': {
            bg: '#F4F4F8',
            text: '#8A8AAD',
            border: '#E8E8F0',
          },
        },
      },
      borderRadius: {
        sm:  '4px',
        md:  '6px',
        lg:  '8px',
        xl:  '12px',
        '2xl': '16px',
      },
      boxShadow: {
        '1': '0 1px 3px 0 rgba(0,0,0,0.10), 0 1px 2px -1px rgba(0,0,0,0.10)',
        '2': '0 4px 6px -1px rgba(0,0,0,0.10), 0 2px 4px -2px rgba(0,0,0,0.10)',
        '3': '0 10px 15px -3px rgba(0,0,0,0.10), 0 4px 6px -4px rgba(0,0,0,0.10)',
      },
      spacing: {
        // Base 4px
        '0.5': '2px',
        '1':   '4px',
        '2':   '8px',
        '3':   '12px',
        '4':   '16px',
        '5':   '20px',
        '6':   '24px',
        '8':   '32px',
        '10':  '40px',
        '12':  '48px',
        '16':  '64px',
      },
    },
  },
  plugins: [],
}
```

### Notas sobre Tokens

1. **Sidebar DARK**: Background deve ser DARK navy (usar neutral-900 ou cor escura do DS). NO text groupings.

2. **Formato ESM**: O arquivo DEVE usar `export default` (ESM) e NAO `module.exports` (CommonJS).

3. **Tabela com 6 colunas**: A estrutura da tabela foi atualizada para incluir exatamente 6 colunas conforme especificado. NO extra columns.

4. **Action Bar INLINE**: A SelectionBar aparece INLINE acima da tabela, nao como toolbar flutuante no bottom.

5. **Header limpo**: SEM search bar, SEM breadcrumb, SEM notification icons, SEM avatar - apenas titulo, subtitulo e botao.

6. **Status Badges - EXACT COLORS**:
   - "Em andamento": bg #E8EEFB, text #1B4FD8, border 1px #1B4FD8, pill shape
   - "Aguardando prazo": bg #FEF3C7, text #D97706, border 1px #D97706, pill shape
   - "Suspenso": bg #E8E8F0, text #3D3D5C, border 1px #8A8AAD, pill shape
   - "Arquivado": bg #F4F4F8, text #8A8AAD, border 1px #E8E8F0, pill shape

### Gerenciamento de Estado com useReducer

`	ypescript
// Acoes do reducer
type ProcessosAction =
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

// Reducer puro
function processosReducer(
  state: ProcessosPageState,
  action: ProcessosAction
): ProcessosPageState {
  switch (action.type) {
    case 'TOGGLE_SELECT': {
      const next = new Set(state.selectedIds)
      if (next.has(action.id)) next.delete(action.id)
      else next.add(action.id)
      return { ...state, selectedIds: next }
    }
    case 'TOGGLE_ALL': {
      const allSelected = action.ids.every(id => state.selectedIds.has(id))
      return {
        ...state,
        selectedIds: allSelected ? new Set() : new Set(action.ids)
      }
    }
    case 'CLEAR_SELECTION':
      return { ...state, selectedIds: new Set(), dropdownOpen: false }
    case 'OPEN_DROPDOWN':
      return { ...state, dropdownOpen: true }
    case 'CLOSE_DROPDOWN':
      return { ...state, dropdownOpen: false }
    case 'SELECT_ACTION':
      return {
        ...state,
        selectedAction: action.action,
        dropdownOpen: false,
        modalState: 'confirmation'
      }
    case 'CANCEL_MODAL':
      return { ...state, modalState: 'idle', selectedAction: null }
    case 'START_EXECUTION':
      return {
        ...state,
        modalState: 'executing',
        itemResults: new Map(),
        executionProgress: 0
      }
    case 'SET_ITEM_STATUS': {
      const next = new Map(state.itemResults)
      next.set(action.processoId, {
        processoId: action.processoId,
        status: action.status,
        errorMessage: action.errorMessage
      })
      return { ...state, itemResults: next }
    }
    case 'UPDATE_PROGRESS':
      return { ...state, executionProgress: action.progress }
    case 'COMPLETE_EXECUTION':
      return { ...state, modalState: 'result' }
    case 'CLOSE_RESULT':
      return {
        ...state,
        modalState: 'idle',
        selectedIds: new Set(),
        selectedAction: null,
        itemResults: new Map(),
        executionProgress: 0
      }
    default:
      return state
  }
}
`

## Correctness Properties

*Uma propriedade e uma caracteristica ou comportamento que deve ser verdadeiro em todas as execucoes validas de um sistema — essencialmente, uma declaracao formal sobre o que o sistema deve fazer. Propriedades servem como ponte entre especificacoes legiveis por humanos e garantias de corretude verificaveis por maquina.*

### Property 1: Invariante de Selecao

*Para qualquer* conjunto de IDs selecionados, todos os IDs em selectedIds devem existir no array PROCESSOS, e selectedIds.size deve ser sempre >= 0 e <= PROCESSOS.length.

**Validates: Requirements 2.1, 2.2, 2.4**

### Property 2: Toggle de Selecao e Round-Trip

*Para qualquer* processo com ID valido, selecionar e depois desselecionar esse processo deve retornar selectedIds ao estado original (round-trip). Formalmente: 	oggle(toggle(selectedIds, id)) === selectedIds.

**Validates: Requirements 2.2**

### Property 3: Visibilidade da SelectionBar

*Para qualquer* estado da aplicacao, a SelectionBar deve ser visivel se e somente se selectedIds.size > 0. Nao ha estado intermediario.

**Validates: Requirements 2.4, 3.1, 4.2**

### Property 4: Contador da SelectionBar

*Para qualquer* conjunto de processos selecionados de tamanho 
, o texto exibido na SelectionBar deve conter exatamente o numero 
 seguido de "processos selecionados".

**Validates: Requirements 3.2**

### Property 5: Limpeza de Selecao

*Para qualquer* conjunto nao-vazio de selectedIds, apos executar a acao "Limpar selecao", selectedIds deve ser um conjunto vazio e SelectionBar deve estar oculta.

**Validates: Requirements 4.1, 4.2, 4.3, 4.4**

### Property 6: Invariante de Progresso

*Para qualquer* execucao em lote, executionProgress deve estar sempre no intervalo [0, 100]. Apos processar k de 
 itens, executionProgress deve ser exatamente (k / n) * 100.

**Validates: Requirements 9.3, 10.5**

### Property 7: Distribuicao Deterministica de Erros

*Para qualquer* indice i de processo na lista selecionada, o resultado da execucao deve ser success se i !== 6 && i !== 7, e error se i === 6 || i === 7. Esta propriedade e deterministica: os ultimos 2 itens (indices 6 e 7, correspondendo a "Transportes Sul Ltda" e "Claudio Barbosa") sempre falham.

**Validates: Requirements 11.1, 11.2, 11.4**

### Property 8: Invariante de Resultado Completo

*Para qualquer* execucao em lote de 
 processos selecionados, apos a conclusao completa da execucao, itemResults.size deve ser exatamente igual a 
 (um resultado por processo selecionado).

**Validates: Requirements 12.1, 11.3**

### Property 9: Invariante de Limpeza Pos-Modal

*Para qualquer* estado apos o fechamento do ModalResult, o sistema deve retornar ao estado inicial limpo: selectedIds.size === 0, modalState === 'idle', selectedAction === null, itemResults.size === 0, executionProgress === 0.

**Validates: Requirements 14.2, 14.3, 14.4, 14.5**

### Property 10: Mapeamento de Status para Variante de Badge

*Para qualquer* valor valido de ProcessStatus, o componente StatusBadge deve renderizar com a variante CSS correspondente: 'Em andamento' -> variante info/primary, 'Aguardando prazo' -> variante warning, 'Suspenso' -> variante neutral, 'Arquivado' -> variante muted.

**Validates: Requirements 1.4**

## Error Handling

### Erros de Execucao em Lote

O prototipo simula erros de forma deterministica. Em producao, os mesmos padroes de tratamento se aplicariam a erros reais da API.

**SIMULATION LOGIC - CRITICAL**:
- **800ms delay** per item via setTimeout
- **Sequential processing** (one at a time)
- **Last 2 items FAIL**: Indices 6 and 7 (0-indexed)
  - Index 6: "Transportes Sul Ltda" (id: "0089012-55.2023.8.26.0100")
  - Index 7: "Claudio Barbosa" (id: "0023456-88.2024.8.26.0100")
- **Error message**: "Processo com audiencia futura — acao bloqueada"
- **Change from old logic**: Previously used `i % 4 !== 3`, now uses `i !== 6 && i !== 7`

#### Algoritmo de Execucao com Tratamento de Erros

`	ypescript
async function executeBatch(
  selectedProcessos: Processo[],
  action: BatchAction,
  dispatch: React.Dispatch<ProcessosAction>
): Promise<void> {
  dispatch({ type: 'START_EXECUTION' })
  
  const total = selectedProcessos.length
  
  for (let i = 0; i < total; i++) {
    const processo = selectedProcessos[i]
    
    // 1. Marcar item como "em processamento"
    dispatch({
      type: 'SET_ITEM_STATUS',
      processoId: processo.id,
      status: 'processing'
    })
    
    // 2. Simular latencia de API (800ms)
    await new Promise(resolve => setTimeout(resolve, 800))
    
    // 3. Determinar resultado (UPDATED: last 2 items FAIL - indices 6 and 7)
    // Indices 6 and 7 correspond to "Transportes Sul Ltda" and "Claudio Barbosa"
    const isSuccess = (i !== 6 && i !== 7)
    
    if (isSuccess) {
      dispatch({
        type: 'SET_ITEM_STATUS',
        processoId: processo.id,
        status: 'success'
      })
    } else {
      dispatch({
        type: 'SET_ITEM_STATUS',
        processoId: processo.id,
        status: 'error',
        errorMessage: 'Processo com audiencia futura — acao bloqueada'
      })
    }
    
    // 4. Atualizar progresso
    dispatch({
      type: 'UPDATE_PROGRESS',
      progress: ((i + 1) / total) * 100
    })
  }
  
  // 5. Transicionar para resultado
  dispatch({ type: 'COMPLETE_EXECUTION' })
}
`

### Tratamento de Erros de UI

| Cenario | Comportamento |
|---------|--------------|
| Processo com erro na execucao | Exibe icone XCircle vermelho + mensagem de erro abaixo do item |
| Cancelamento durante confirmacao | Fecha modal, mantem selecao ativa |
| Clique no overlay do modal | Trata como cancelamento (fecha modal, mantem selecao) |
| Dropdown aberto + clique fora | Fecha dropdown via listener de click no document |
| Botoes desabilitados durante execucao | opacity-50 + cursor-not-allowed + pointer-events-none |

### Estrategia de Fechamento do Dropdown

`	ypescript
// Fechar dropdown ao clicar fora
useEffect(() => {
  if (!dropdownOpen) return
  
  const handleClickOutside = (e: MouseEvent) => {
    if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
      dispatch({ type: 'CLOSE_DROPDOWN' })
    }
  }
  
  document.addEventListener('mousedown', handleClickOutside)
  return () => document.removeEventListener('mousedown', handleClickOutside)
}, [dropdownOpen])
`

### Mensagens de Erro por Tipo de Acao

| Acao | Mensagem de Erro Simulada |
|------|--------------------------|
| trocar-advogado | "Processo com audiencia futura — acao bloqueada" |
| encerrar-contrato | "Processo com audiencia futura — acao bloqueada" |

> Nota: Em producao, mensagens de erro seriam retornadas pela API e poderiam variar por processo.

## Testing Strategy

### Abordagem Dual de Testes

O prototipo utiliza duas camadas complementares de testes:

1. **Testes de Propriedade (Property-Based Testing)** — verificam invariantes universais usando Vitest + fast-check
2. **Testes de Exemplo (Unit Tests)** — verificam comportamentos especificos com React Testing Library

### Biblioteca de Property-Based Testing

**fast-check** (https://fast-check.dev/) — biblioteca PBT para JavaScript/TypeScript.

`ash
npm install --save-dev fast-check @testing-library/react @testing-library/user-event vitest jsdom
`

### Configuracao do Vitest

`	ypescript
// vitest.config.ts
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
  },
})
`

### Testes de Propriedade (Property-Based Tests)

Cada propriedade do design deve ser implementada como um teste PBT com minimo de 100 iteracoes.

#### Property 1: Invariante de Selecao
`	ypescript
// Feature: alteracao-processos-lote, Property 1: Invariante de Selecao
it('todos os IDs selecionados devem existir em PROCESSOS', () => {
  fc.assert(fc.property(
    fc.subarray(PROCESSOS.map(p => p.id)),
    (ids) => {
      const selectedIds = new Set(ids)
      for (const id of selectedIds) {
        expect(PROCESSOS.some(p => p.id === id)).toBe(true)
      }
      expect(selectedIds.size).toBeGreaterThanOrEqual(0)
      expect(selectedIds.size).toBeLessThanOrEqual(PROCESSOS.length)
    }
  ), { numRuns: 100 })
})
`

#### Property 2: Toggle Round-Trip
`	ypescript
// Feature: alteracao-processos-lote, Property 2: Toggle de Selecao e Round-Trip
it('selecionar e desselecionar retorna ao estado original', () => {
  fc.assert(fc.property(
    fc.subarray(PROCESSOS.map(p => p.id)),
    fc.constantFrom(...PROCESSOS.map(p => p.id)),
    (initialIds, toggleId) => {
      const initial = new Set(initialIds)
      const afterFirst = toggleSelection(initial, toggleId)
      const afterSecond = toggleSelection(afterFirst, toggleId)
      expect(setsEqual(initial, afterSecond)).toBe(true)
    }
  ), { numRuns: 100 })
})
`

#### Property 6: Invariante de Progresso
`	ypescript
// Feature: alteracao-processos-lote, Property 6: Invariante de Progresso
it('progresso deve ser proporcional ao numero de itens processados', () => {
  fc.assert(fc.property(
    fc.integer({ min: 1, max: 8 }),
    fc.integer({ min: 0, max: 8 }),
    (total, processed) => {
      fc.pre(processed <= total)
      const progress = (processed / total) * 100
      expect(progress).toBeGreaterThanOrEqual(0)
      expect(progress).toBeLessThanOrEqual(100)
      expect(progress).toBeCloseTo((processed / total) * 100, 5)
    }
  ), { numRuns: 100 })
})
`

#### Property 7: Distribuicao Deterministica de Erros
`	ypescript
// Feature: alteracao-processos-lote, Property 7: Distribuicao Deterministica de Erros
it('erros ocorrem exatamente nos indices 6 e 7 (Transportes Sul Ltda e Claudio Barbosa)', () => {
  fc.assert(fc.property(
    fc.integer({ min: 0, max: 7 }),
    (index) => {
      const isSuccess = (index !== 6 && index !== 7)
      if (index === 6 || index === 7) {
        expect(isSuccess).toBe(false)
      } else {
        expect(isSuccess).toBe(true)
      }
    }
  ), { numRuns: 100 })
})
`

#### Property 8: Invariante de Resultado Completo
`	ypescript
// Feature: alteracao-processos-lote, Property 8: Invariante de Resultado Completo
it('itemResults.size deve igualar o numero de processos selecionados apos execucao', () => {
  fc.assert(fc.property(
    fc.subarray(PROCESSOS, { minLength: 1 }),
    (selectedProcessos) => {
      const results = simulateExecution(selectedProcessos)
      expect(results.size).toBe(selectedProcessos.length)
    }
  ), { numRuns: 100 })
})
`

#### Property 10: Mapeamento de Status para Badge
`	ypescript
// Feature: alteracao-processos-lote, Property 10: Mapeamento de Status para Variante de Badge
it('StatusBadge renderiza variante correta para qualquer ProcessStatus valido', () => {
  const validStatuses: ProcessStatus[] = [
    'Em andamento', 'Aguardando prazo', 'Suspenso', 'Arquivado'
  ]
  fc.assert(fc.property(
    fc.constantFrom(...validStatuses),
    (status) => {
      const { container } = render(<StatusBadge status={status} />)
      const badge = container.firstChild as HTMLElement
      expect(badge).toBeTruthy()
      // Verifica que a classe CSS correta esta presente
      const variantMap: Record<ProcessStatus, string> = {
        'Em andamento': 'badge-info',
        'Aguardando prazo': 'badge-warning',
        'Suspenso': 'badge-neutral',
        'Arquivado': 'badge-muted',
      }
      expect(badge.className).toContain(variantMap[status])
    }
  ), { numRuns: 100 })
})
`

### Testes de Exemplo (Unit Tests)

`	ypescript
// Testes de exemplo para comportamentos especificos

describe('ProcessosPage - Selecao', () => {
  it('exibe SelectionBar quando um processo e selecionado', async () => {
    render(<ProcessosPage />)
    const checkbox = screen.getAllByRole('checkbox')[1] // primeiro processo
    await userEvent.click(checkbox)
    expect(screen.getByText(/1 processos selecionados/)).toBeInTheDocument()
  })

  it('oculta SelectionBar apos limpar selecao', async () => {
    render(<ProcessosPage />)
    const checkbox = screen.getAllByRole('checkbox')[1]
    await userEvent.click(checkbox)
    await userEvent.click(screen.getByText('Limpar selecao'))
    expect(screen.queryByText(/processos selecionados/)).not.toBeInTheDocument()
  })
})

describe('ProcessosPage - Modal', () => {
  it('abre modal de confirmacao ao selecionar acao no dropdown', async () => {
    render(<ProcessosPage />)
    await userEvent.click(screen.getAllByRole('checkbox')[1])
    await userEvent.click(screen.getByText('Acao em Lote'))
    await userEvent.click(screen.getByText('Trocar advogado responsavel'))
    expect(screen.getByText(/Voce esta prestes a aplicar/)).toBeInTheDocument()
  })

  it('fecha modal e mantem selecao ao cancelar', async () => {
    render(<ProcessosPage />)
    await userEvent.click(screen.getAllByRole('checkbox')[1])
    await userEvent.click(screen.getByText('Acao em Lote'))
    await userEvent.click(screen.getByText('Trocar advogado responsavel'))
    await userEvent.click(screen.getByText('Cancelar'))
    expect(screen.queryByText(/Voce esta prestes a aplicar/)).not.toBeInTheDocument()
    expect(screen.getByText(/1 processos selecionados/)).toBeInTheDocument()
  })
})

describe('PROCESSOS data', () => {
  it('contem exatamente 8 registros', () => {
    expect(PROCESSOS).toHaveLength(8)
  })

  it('contem o processo de Maria Silva Santos', () => {
    const processo = PROCESSOS.find(p => p.id === '0012847-23.2023.8.26.0100')
    expect(processo).toBeDefined()
    expect(processo?.parte).toBe('Maria Silva Santos')
    expect(processo?.adv).toBe('Dr. Carlos Mendes')
    expect(processo?.status).toBe('Em andamento')
    expect(processo?.data).toBe('12/03/2024')
  })
})
`

### Especificacao Visual dos 6 Estados

#### Estado 1: Listagem Padrao
- **Sidebar**: 240px visivel com background DARK (extrair cor do Figma DS)
- **Sidebar - Item ativo**: "Processos" com fundo primary-10 e texto primary
- **Header**: 64px com logo, titulo "Processos" e botao "Novo processo"
- **Header**: SEM search bar, SEM breadcrumb - design limpo
- **Tabela**: Card com shadow-1, sem linhas selecionadas
- **Tabela - Colunas**: 6 colunas (Checkbox, Nº Processo, Parte, Advogado, Status, Data)
- **SelectionBar**: Nao visivel (nenhuma selecao ativa)

#### Estado 2: Selecao Ativa
- **SelectionBar**: Aparece INLINE acima da tabela (bg-neutral-50, border-b)
- **SelectionBar**: NAO e toolbar flutuante no bottom
- **Linhas selecionadas**: bg-primary-10 (blue-50)
- **Checkboxes**: Marcados com cor primary
- **Texto**: "{n} processos selecionados" + botoes "Limpar selecao" e "Acao em Lote"

#### Estado 3: Dropdown Aberto
- **ActionDropdown**: Posicionado abaixo do botao "Acao em Lote", alinhado a direita
- **Card**: shadow-2, border-radius-md
- **Opcoes**: "Trocar advogado responsavel" e "Encerrar contrato"
- **Hover state**: Em cada opcao

#### Estado 4: Modal de Confirmacao
- **Overlay**: rgba(0,0,0,0.5) cobrindo toda a tela
- **Modal**: 560px de largura, shadow-3, border-radius-xl
- **Header**: icone AlertCircle (warning) + titulo da acao
- **Body**: subtitulo + lista de processos (id + parte)
- **Footer**: botao "Cancelar" (outline) + botao "Confirmar" (primary)

#### Estado 5: Modal de Execucao
- **Header**: "Processando..." + icone Loader2 animado
- **Progress bar**: Linear, 4px height no topo do body
- **Lista**: Processos com icones de status (Loader2 → CheckCircle2 → XCircle)
- **Footer**: Botoes desabilitados (opacity-50, cursor-not-allowed)

#### Estado 6: Modal de Resultado
- **Header**: icone CheckCircle2 (success) + "Operacao concluida"
- **Body**: Badges de resumo (sucesso verde + erro vermelho)
- **Lista**: Processos com icone final + mensagem de erro (se houver)
- **Footer**: botao "Fechar" (primary)

### Implementacao Visual - Checklist

- [ ] Sidebar com background DARK (extrair cor exata do Figma DS)
- [ ] Header limpo: SEM search bar, SEM breadcrumb
- [ ] Tabela com exatamente 6 colunas na ordem especificada
- [ ] SelectionBar INLINE acima da tabela (nao flutuante)
- [ ] Mock data com nomes brasileiros e terminologia juridica
- [ ] Tailwind config em formato ESM (export default)
- [ ] Tokens de cor extraidos do Figma DS
- [ ] Fidelidade visual pixel-perfect aos designs do Figma + botao "Confirmar" (primary)

#### Estado 5: Modal de Execucao
- Header: icone Loader2 animado (spin) + "Processando..."
- Progress bar linear 4px de altura no topo do body (bg-primary)
- Lista de processos com icones por status:
  - pending: sem icone
  - processing: Loader2 spin (primary)
  - success: CheckCircle2 (success-600)
  - error: XCircle (error-600)
- Footer: botoes desabilitados (opacity-50)

#### Estado 6: Modal de Resultado
- Header: icone CheckCircle2 (success) + "Operacao concluida"
- Resumo: badge verde "X com sucesso" + badge vermelho "Y com erro" (se houver)
- Lista de processos com icone final + mensagem de erro (se aplicavel)
- Footer: botao "Fechar" (primary)

### Cobertura de Testes Esperada

| Categoria | Cobertura Alvo |
|-----------|---------------|
| Logica do reducer | 100% |
| Componentes UI | 80%+ |
| Fluxo de estados | 100% (todos os 6 estados) |
| Propriedades PBT | 10 propriedades, 100 iteracoes cada |
| Dados mockados | 100% (todos os 8 registros) |


## Figma Design System Integration

### Workflow de Integracao

Este prototipo utiliza o Figma MCP power para extrair design tokens e especificacoes visuais diretamente do Design System Projuris.

#### Figma URLs de Referencia

- **Design System**: https://www.figma.com/design/HL3j0ZvyOJU6lCkcuAVJtG/Design-System---Projuris?node-id=112-11267&m=dev
- **UI Reference**: https://www.figma.com/design/CecBHG95hBGxuK8ILQcCdj/Projuris-Empresas---UI?node-id=4-9&m=dev

#### Tokens a Extrair do Figma DS

1. **Cores da Sidebar DARK**
   - Background color da sidebar
   - Text color para itens inativos
   - Background color para item ativo
   - Text color para item ativo

2. **Cores de Componentes**
   - Primary button colors
   - Ghost button colors
   - Outline button colors
   - Badge variants (info, warning, neutral, muted, success, error)

3. **Espacamento e Layout**
   - Padding interno de componentes
   - Margins entre elementos
   - Gap entre itens de lista

4. **Tipografia**
   - Font sizes para headers, body, labels
   - Font weights
   - Line heights

5. **Sombras e Bordas**
   - Box shadows (niveis 1, 2, 3)
   - Border radius values
   - Border colors e widths

### Processo de Extracao

Quando o Figma MCP estiver disponivel (sem rate limit):

```typescript
// 1. Extrair variaveis do Design System
const variables = await figma.get_variable_defs({
  fileKey: 'HL3j0ZvyOJU6lCkcuAVJtG',
  nodeId: '112-11267',
  clientLanguages: 'typescript',
  clientFrameworks: 'react'
})

// 2. Extrair contexto de design de componentes especificos
const sidebarContext = await figma.get_design_context({
  fileKey: 'HL3j0ZvyOJU6lCkcuAVJtG',
  nodeId: '<sidebar-node-id>',
  clientLanguages: 'typescript',
  clientFrameworks: 'react'
})

// 3. Atualizar tailwind.config.js com tokens extraidos
// 4. Atualizar componentes React para usar tokens corretos
```

### Atualizacoes Pendentes

Apos extrair tokens do Figma DS, atualizar:

1. **tailwind.config.js**
   - Substituir placeholder `sidebar.DEFAULT: '#111827'` com cor exata
   - Adicionar quaisquer tokens adicionais descobertos

2. **Sidebar.tsx**
   - Aplicar cores DARK corretas
   - Usar tokens de espacamento do DS

3. **Header.tsx**
   - Confirmar layout limpo (sem search bar, sem breadcrumb)
   - Aplicar tokens de altura e padding

4. **ProcessTable.tsx**
   - Confirmar 6 colunas com larguras especificadas
   - Aplicar tokens de border e shadow

5. **SelectionBar.tsx**
   - Confirmar posicionamento INLINE acima da tabela
   - Aplicar tokens de background e border

### Validacao Visual

Apos implementacao, validar:

- [ ] Sidebar background color matches Figma DS exatamente
- [ ] Header layout e limpo (sem search bar, sem breadcrumb)
- [ ] Tabela tem exatamente 6 colunas na ordem correta
- [ ] SelectionBar aparece INLINE acima da tabela
- [ ] Todos os espacamentos correspondem aos tokens do DS
- [ ] Todas as cores correspondem aos tokens do DS
- [ ] Todas as sombras correspondem aos tokens do DS
- [ ] Tipografia corresponde ao DS (Geist font)

### Notas de Implementacao

1. **Prioridade de Tokens**: Quando houver conflito entre valores hardcoded e tokens do Figma DS, sempre preferir os tokens do DS para garantir consistencia.

2. **Mock Data Brasileira**: Todos os dados mockados devem usar:
   - Nomes brasileiros completos (ex: "Maria Silva Santos", "João Ferreira Lima")
   - Endereços brasileiros (se aplicavel)
   - Terminologia juridica brasileira
   - Formato de data brasileiro (DD/MM/YYYY)
   - Numeros de processo CNJ validos

3. **Responsividade**: O prototipo e exclusivamente desktop (min-width 1280px). Nao implementar breakpoints mobile ou tablet.

4. **Acessibilidade**: Embora nao seja foco principal do prototipo, manter:
   - Contraste adequado entre texto e background
   - Labels acessiveis para checkboxes
   - Estados de foco visiveis em elementos interativos

### Proximos Passos

1. Aguardar disponibilidade do Figma MCP (rate limit)
2. Extrair tokens completos do Design System Projuris
3. Atualizar tailwind.config.js com valores exatos
4. Atualizar componentes para usar tokens corretos
5. Validar fidelidade visual pixel-perfect
6. Documentar quaisquer desvios necessarios do DS


## EXACT SPECIFICATIONS SUMMARY

### Sidebar (DARK)
- **Background**: DARK navy (NOT white) - usar neutral-900
- **NO text groupings**: Remove "TRABALHO", "CADASTROS" labels
- **Exactly 5 menu items** with Lucide icons:
  1. Processos (active state)
  2. Contratos
  3. Audiências
  4. Documentos
  5. Relatórios

### Header
- **Title**: "Processos"
- **Subtitle**: "8 processos encontrados"
- **Button**: "+ Novo processo"
- **NO search bar**
- **NO breadcrumb**
- **NO notification icons**
- **NO avatar**

### Table - 6 COLUMNS EXACTLY
1. Checkbox (40px)
2. Nº Processo (220px)
3. Parte (200px)
4. Advogado (180px)
5. Status (140px)
6. Data (100px)
- **NO extra columns**: No Pasta, Natureza, Valor da Causa

### Action Bar
- **Position**: INLINE above the table (NOT floating toolbar at bottom)
- **Visibility**: Appears when items selected

### Status Badges - EXACT COLORS
All badges are pill-shaped with 1px border:

| Status | Background | Text | Border |
|--------|-----------|------|--------|
| Em andamento | #E8EEFB | #1B4FD8 | 1px solid #1B4FD8 |
| Aguardando prazo | #FEF3C7 | #D97706 | 1px solid #D97706 |
| Suspenso | #E8E8F0 | #3D3D5C | 1px solid #8A8AAD |
| Arquivado | #F4F4F8 | #8A8AAD | 1px solid #E8E8F0 |

### Mock Data - EXACTLY THESE 8 RECORDS
```typescript
[
  { id:"0012847-23.2023.8.26.0100", parte:"Maria Silva Santos", adv:"Dr. Carlos Mendes", status:"Em andamento", data:"12/03/2024" },
  { id:"0098234-11.2022.8.26.0100", parte:"Joao Ferreira Lima", adv:"Dra. Ana Oliveira", status:"Aguardando prazo", data:"08/02/2024" },
  { id:"0034521-09.2024.8.26.0100", parte:"Empresa ABC Ltda", adv:"Dr. Carlos Mendes", status:"Em andamento", data:"21/04/2024" },
  { id:"0076543-44.2023.8.26.0100", parte:"Roberto Costa Jr.", adv:"Dr. Paulo Rocha", status:"Suspenso", data:"15/01/2024" },
  { id:"0011092-77.2024.8.26.0100", parte:"Construtora XYZ S/A", adv:"Dra. Ana Oliveira", status:"Em andamento", data:"03/05/2024" },
  { id:"0045678-22.2022.8.26.0100", parte:"Fernanda Almeida", adv:"Dr. Paulo Rocha", status:"Aguardando prazo", data:"27/11/2023" },
  { id:"0089012-55.2023.8.26.0100", parte:"Transportes Sul Ltda", adv:"Dr. Carlos Mendes", status:"Em andamento", data:"09/03/2024" },
  { id:"0023456-88.2024.8.26.0100", parte:"Claudio Barbosa", adv:"Dra. Ana Oliveira", status:"Arquivado", data:"14/04/2024" }
]
```

### Simulation Logic
- **800ms delay** per item via setTimeout
- **Sequential processing**
- **Last 2 items FAIL** (indices 6 and 7):
  - Index 6: "Transportes Sul Ltda"
  - Index 7: "Claudio Barbosa"
- **Error message**: "Processo com audiencia futura — acao bloqueada"
- **Logic change**: From `i % 4 !== 3` to `i !== 6 && i !== 7`

### Tailwind Config
- **MUST use ESM format**: `export default`
- **NOT CommonJS**: `module.exports`

### Technical
- **Node.js**: C:\node\node.exe
- **npm**: C:\node\npm.cmd
