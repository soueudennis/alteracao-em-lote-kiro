# Plano de Implementação: Alteração de Processos em Lote

## Visão Geral

Implementação do protótipo funcional de alta fidelidade da feature de Alteração de Processos em Lote do Projuris Empresas. O protótipo cobre 6 estados de interface com React 18 + TypeScript + Vite + Tailwind CSS, gerenciamento de estado via `useReducer`, e testes de propriedade com fast-check + Vitest.

## Tasks

- [x] 1. Scaffolding do projeto e configuração do ambiente
  - Criar projeto com `npm create vite@latest` usando template `react-ts`
  - Instalar dependências de produção: `tailwindcss`, `postcss`, `autoprefixer`, `lucide-react`, `@fontsource/geist`
  - Instalar dependências de desenvolvimento: `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/user-event`, `fast-check`, `@vitejs/plugin-react`
  - Inicializar Tailwind com `npx tailwindcss init -p` e configurar `content` para `./src/**/*.{ts,tsx}`
  - Configurar `vitest.config.ts` com environment `jsdom`, globals `true` e `setupFiles: ['./src/test/setup.ts']`
  - Criar `src/test/setup.ts` com import de `@testing-library/jest-dom`
  - Limpar arquivos de boilerplate do Vite (`App.css`, conteúdo de `App.tsx`, `index.css`)
  - _Requirements: 19.1, 19.2, 19.3, 19.4_

- [x] 2. Configuração dos tokens do Design System Projuris no Tailwind
  - Substituir `tailwind.config.js` com a configuração completa de tokens: cores (`blue`, `neutral`, `success`, `error`, `warning`, `primary`), `fontFamily` Geist, `borderRadius`, `boxShadow` e `spacing`
  - Adicionar import da fonte Geist em `src/index.css` via `@fontsource/geist`
  - Configurar diretivas `@tailwind base`, `@tailwind components`, `@tailwind utilities` em `index.css`
  - _Requirements: 16.1, 16.2, 16.3, 16.4_

- [x] 3. Definição dos tipos TypeScript e dados mockados
  - Criar `src/types/index.ts` com todos os tipos: `ProcessStatus`, `BatchAction`, `ModalState`, `ItemExecutionStatus`, `Processo`, `ItemResult`, `ProcessosPageState`, `ProcessosAction`
  - Criar `src/data/processos.ts` com a constante `PROCESSOS` contendo exatamente 8 registros conforme especificado
  - _Requirements: 20.1, 20.2, 20.3, 20.4, 20.5, 20.6, 20.7, 20.8, 20.9_

  - [x] 3.1 Escrever testes de exemplo para os dados mockados
    - Verificar que `PROCESSOS` contém exatamente 8 registros
    - Verificar campos do processo "0012847-23.2023.8.26.0100" (Maria Silva Santos)
    - _Requirements: 20.1, 20.2_

- [x] 4. Implementar o `processosReducer` e tipos de actions
  - Criar `src/reducers/processosReducer.ts` com o reducer puro e o estado inicial
  - Implementar todos os 12 casos de action: `TOGGLE_SELECT`, `TOGGLE_ALL`, `CLEAR_SELECTION`, `OPEN_DROPDOWN`, `CLOSE_DROPDOWN`, `SELECT_ACTION`, `CANCEL_MODAL`, `START_EXECUTION`, `SET_ITEM_STATUS`, `UPDATE_PROGRESS`, `COMPLETE_EXECUTION`, `CLOSE_RESULT`
  - Garantir imutabilidade: `Set` e `Map` devem ser recriados a cada mutação
  - _Requirements: 18.1, 18.2, 18.3, 18.4, 18.5, 21.1, 21.2, 21.3, 21.4, 21.5, 21.6, 21.7_

  - [x] 4.1 Escrever property test — Property 1: Invariante de Seleção
    - Usar `fc.subarray` sobre IDs de `PROCESSOS` para gerar subconjuntos arbitrários
    - Verificar que todos os IDs em `selectedIds` existem em `PROCESSOS` e que `size` está em `[0, PROCESSOS.length]`
    - **Property 1: Invariante de Seleção**
    - **Validates: Requirements 2.1, 2.2, 2.4**

  - [x] 4.2 Escrever property test — Property 2: Toggle Round-Trip
    - Usar `fc.subarray` para estado inicial e `fc.constantFrom` para ID a alternar
    - Verificar que `toggle(toggle(selectedIds, id))` retorna ao estado original
    - **Property 2: Toggle de Seleção e Round-Trip**
    - **Validates: Requirements 2.2**

  - [x] 4.3 Escrever property test — Property 5: Limpeza de Seleção
    - Verificar que após `CLEAR_SELECTION`, `selectedIds.size === 0` e `dropdownOpen === false`
    - **Property 5: Limpeza de Seleção**
    - **Validates: Requirements 4.1, 4.2, 4.3, 4.4**

- [x] 5. Checkpoint — Reducer e tipos
  - Garantir que todos os testes do reducer passam, ask the user if questions arise.

- [x] 6. Implementar componentes de UI base
  - Criar `src/components/ui/Button.tsx` com variantes `primary`, `ghost`, `outline`; tamanhos `sm`, `md`, `lg`; suporte a `leftIcon`, `rightIcon`, `isLoading`
  - Criar `src/components/ui/Checkbox.tsx` com suporte a `checked`, `indeterminate`, `onChange`, `disabled`; usar `useRef` para aplicar `indeterminate` via DOM
  - Criar `src/components/ui/Badge.tsx` com variantes `info`, `warning`, `neutral`, `muted`, `success`, `error`
  - _Requirements: 1.4, 2.1, 2.2, 16.4, 16.5_

  - [x] 6.1 Escrever property test — Property 10: Mapeamento de Status para Badge
    - Usar `fc.constantFrom` sobre os 4 valores de `ProcessStatus`
    - Renderizar `StatusBadge` e verificar que a classe CSS da variante correta está presente
    - **Property 10: Mapeamento de Status para Variante de Badge**
    - **Validates: Requirements 1.4**

- [x] 7. Implementar componentes de layout
  - Criar `src/components/layout/Sidebar.tsx` com largura 240px, logo Projuris, e 5 itens de navegação estáticos (Processos ativo, Contratos, Audiências, Documentos, Relatórios) usando ícones Lucide
  - Criar `src/components/layout/Header.tsx` com altura 64px, título "Processos" e botão "Novo processo" (primary)
  - Criar `src/components/layout/AppLayout.tsx` como wrapper com sidebar fixa + header fixo + área de conteúdo com `padding 32px`
  - _Requirements: 15.1, 15.2, 15.3, 15.4_

- [x] 8. Implementar componentes da tabela de processos
  - Criar `src/components/processos/StatusBadge.tsx` mapeando `ProcessStatus` para variante do `Badge`: `Em andamento` → `info`, `Aguardando prazo` → `warning`, `Suspenso` → `neutral`, `Arquivado` → `muted`
  - Criar `src/components/processos/ProcessRow.tsx` com checkbox, número do processo, parte, advogado, `StatusBadge` e data; aplicar `bg-primary-10` quando `isSelected`
  - Criar `src/components/processos/ProcessTable.tsx` com header de tabela (checkbox master com estado `indeterminate`, colunas com larguras especificadas) e lista de `ProcessRow`
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 2.3_

- [x] 9. Implementar SelectionBar e ActionDropdown
  - Criar `src/components/processos/ActionDropdown.tsx` com botão "Ação em Lote" (primary), dropdown posicionado abaixo alinhado à direita com `shadow-2`, duas opções de ação, e listener `mousedown` no `document` para fechar ao clicar fora via `useRef`
  - Criar `src/components/processos/SelectionBar.tsx` com texto "{n} processos selecionados", botão ghost "Limpar seleção" e `ActionDropdown`; visível apenas quando `count > 0`
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 4.1, 5.1, 5.2, 5.3, 5.4_

  - [x] 9.1 Escrever property test — Property 3: Visibilidade da SelectionBar
    - Verificar que `SelectionBar` é visível se e somente se `count > 0`
    - **Property 3: Visibilidade da SelectionBar**
    - **Validates: Requirements 2.4, 3.1, 4.2**

  - [x] 9.2 Escrever property test — Property 4: Contador da SelectionBar
    - Usar `fc.integer({ min: 1, max: 8 })` para gerar contagens arbitrárias
    - Verificar que o texto renderizado contém exatamente `n` seguido de "processos selecionados"
    - **Property 4: Contador da SelectionBar**
    - **Validates: Requirements 3.2**

- [x] 10. Implementar Modal de Confirmação (Estado 4)
  - Criar `src/components/modal/ModalConfirmation.tsx` com overlay `rgba(0,0,0,0.5)`, card 560px, `shadow-3`, `border-radius-xl`
  - Header: ícone `AlertCircle` (warning) + título da ação selecionada
  - Body: subtítulo "Você está prestes a aplicar esta ação em {n} processos:" + lista de processos (id + parte)
  - Footer: botão "Cancelar" (outline) + botão "Confirmar" (primary)
  - Fechar ao clicar no overlay (tratar como cancelamento)
  - _Requirements: 6.2, 6.3, 6.4, 6.5, 7.1, 7.2, 7.3, 7.4, 7.5, 8.1, 8.2, 8.3, 8.4_

- [x] 11. Implementar Modal de Execução com lógica assíncrona (Estado 5)
  - Criar `src/components/modal/ModalExecution.tsx` com header "Processando..." + ícone `Loader2` animado, barra de progresso linear 4px no topo do body, lista de processos com ícones de status por item (`Loader2` spin → `CheckCircle2` → `XCircle`), footer com botões desabilitados (`opacity-50 cursor-not-allowed pointer-events-none`)
  - Criar função `executeBatch` em `src/utils/executeBatch.ts` com loop sequencial, `setTimeout` de 800ms por item, lógica determinística `i % 4 !== 3` para sucesso/erro, e dispatches de `SET_ITEM_STATUS`, `UPDATE_PROGRESS`, `COMPLETE_EXECUTION`
  - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 10.1, 10.2, 10.3, 10.4, 10.5, 11.1, 11.2, 11.3, 11.4, 11.5_

  - [x] 11.1 Escrever property test — Property 6: Invariante de Progresso
    - Usar `fc.integer` para `total` e `processed` com `fc.pre(processed <= total)`
    - Verificar que `(processed / total) * 100` está em `[0, 100]` e é proporcional
    - **Property 6: Invariante de Progresso**
    - **Validates: Requirements 9.3, 10.5**

  - [x] 11.2 Escrever property test — Property 7: Distribuição Determinística de Erros
    - Usar `fc.integer({ min: 0, max: 100 })` para índices arbitrários
    - Verificar que `index % 4 === 3` implica erro e `index % 4 !== 3` implica sucesso
    - **Property 7: Distribuição Determinística de Erros**
    - **Validates: Requirements 11.1, 11.2, 11.4**

  - [x] 11.3 Escrever property test — Property 8: Invariante de Resultado Completo
    - Usar `fc.subarray(PROCESSOS, { minLength: 1 })` para subconjuntos arbitrários
    - Verificar que `simulateExecution(selectedProcessos).size === selectedProcessos.length`
    - **Property 8: Invariante de Resultado Completo**
    - **Validates: Requirements 12.1, 11.3**

- [x] 12. Implementar Modal de Resultado (Estado 6)
  - Criar `src/components/modal/ModalResult.tsx` com header ícone `CheckCircle2` (success) + "Operação concluída"
  - Body: badges de resumo (sucesso verde + erro vermelho quando houver), lista de processos com ícone final (`CheckCircle2` ou `XCircle`) e mensagem de erro abaixo dos itens com falha (cor de erro, 12px)
  - Footer: botão "Fechar" (primary)
  - _Requirements: 12.1, 12.2, 12.3, 12.4, 12.5, 13.1, 13.2, 13.3, 13.4, 14.1_

  - [x] 12.1 Escrever property test — Property 9: Invariante de Limpeza Pós-Modal
    - Verificar que após `CLOSE_RESULT`, o estado retorna ao estado inicial limpo: `selectedIds.size === 0`, `modalState === 'idle'`, `selectedAction === null`, `itemResults.size === 0`, `executionProgress === 0`
    - **Property 9: Invariante de Limpeza Pós-Modal**
    - **Validates: Requirements 14.2, 14.3, 14.4, 14.5**

- [x] 13. Criar container `BatchActionModal`
  - Criar `src/components/modal/BatchActionModal.tsx` que renderiza condicionalmente `ModalConfirmation`, `ModalExecution` ou `ModalResult` com base em `modalState`
  - Renderizar `null` quando `modalState === 'idle'`
  - _Requirements: 6.2, 9.1, 12.1_

- [x] 14. Integração completa em `ProcessosPage`
  - Criar `src/components/processos/ProcessosPage.tsx` com `useReducer(processosReducer, initialState)`
  - Conectar `ProcessTable` com `selectedIds`, `onToggleSelect` e `onToggleAll`
  - Renderizar `SelectionBar` condicionalmente quando `selectedIds.size > 0`
  - Conectar `ActionDropdown` com `dropdownOpen`, `onToggle`, `onSelect`, `onClose`
  - Chamar `executeBatch` ao receber dispatch de `START_EXECUTION` (via `useEffect` ou handler de `onConfirm`)
  - Conectar `BatchActionModal` com todos os props de estado e callbacks
  - _Requirements: 2.4, 3.1, 5.5, 6.1, 8.1, 8.2, 8.3, 9.1, 14.2, 14.3, 14.4, 14.5, 18.1, 18.2, 18.3, 18.4, 18.5, 21.1, 21.2, 21.3, 21.4, 21.5, 21.6, 21.7_

- [x] 15. Montar `App.tsx` e verificar renderização final
  - Atualizar `src/App.tsx` para renderizar `AppLayout` com `ProcessosPage` como filho
  - Verificar que `src/main.tsx` importa `App` e `index.css` corretamente
  - Confirmar que não há erros de TypeScript (`tsc --noEmit`)
  - _Requirements: 15.1, 15.2, 15.3, 15.4, 15.5, 17.1, 17.2, 17.3, 19.4, 19.5_

- [x] 16. Checkpoint final — Testes e build
  - Executar `npx vitest --run` e garantir que todos os testes passam
  - Executar `npm run build` e garantir que o build de produção conclui sem erros
  - Garantir que todos os 6 estados de interface são alcançáveis via interação manual
  - Ensure all tests pass, ask the user if questions arise.

## Notas

- Tasks marcadas com `*` são opcionais e podem ser puladas para um MVP mais rápido
- Cada task referencia os requisitos específicos para rastreabilidade
- Os checkpoints garantem validação incremental antes de avançar
- Os property tests validam invariantes universais do sistema (Properties 1–10 do design)
- Os testes de exemplo validam comportamentos específicos e casos de borda
- A lógica de execução em lote é determinística: erro ocorre quando `index % 4 === 3`
- O protótipo é exclusivamente desktop (min-width 1280px) — não implementar breakpoints mobile
