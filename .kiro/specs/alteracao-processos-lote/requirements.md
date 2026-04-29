# Requirements Document

## Introduction

Este documento especifica os requisitos para o protótipo funcional de alta fidelidade da feature de Alteração de Processos em Lote do Projuris Empresas. O sistema permitirá que usuários selecionem múltiplos processos em uma listagem e executem ações em lote (trocar advogado responsável ou encerrar contrato), com feedback visual completo do início ao fim da operação.

O protótipo será desenvolvido em React 18 + TypeScript, utilizando o Design System Projuris como referência visual, e implementará 6 estados distintos de interface para cobrir todo o fluxo de interação.

## Glossary

- **Sistema**: O protótipo funcional de alta fidelidade da feature de Alteração de Processos em Lote
- **Usuário**: Profissional jurídico que utiliza o Projuris Empresas para gerenciar processos
- **Processo**: Registro de processo judicial exibido na listagem, contendo número, parte, advogado, status e data
- **Seleção_Ativa**: Estado em que um ou mais processos estão marcados via checkbox
- **Barra_de_Ações**: Componente de interface que aparece quando há Seleção_Ativa, exibindo contador e botão de ação
- **Modal_de_Confirmação**: Diálogo que exibe a lista de processos afetados e solicita confirmação do usuário
- **Modal_de_Execução**: Estado do modal durante o processamento das ações em lote
- **Modal_de_Resultado**: Estado final do modal exibindo sucesso e erros da operação
- **Ação_em_Lote**: Operação aplicada simultaneamente a múltiplos processos selecionados
- **Design_System_Projuris**: Conjunto de componentes, tokens de cor, tipografia e espaçamento definidos nos arquivos Figma de referência
- **Listagem_Padrão**: Estado inicial da interface sem processos selecionados

## Requirements

### Requirement 1: Exibição da Listagem de Processos

**User Story:** Como usuário, eu quero visualizar uma tabela com todos os processos disponíveis, para que eu possa identificar quais processos desejo selecionar para ações em lote.

#### Acceptance Criteria

1. THE Sistema SHALL render a tabela de processos com 8 registros mockados contendo id, parte, advogado, status e data
2. THE Sistema SHALL exibir as colunas na seguinte ordem: checkbox (40px), Nº Processo (220px), Parte (200px), Advogado (180px), Status (140px), Data (100px)
3. THE Sistema SHALL aplicar estilo de header com texto uppercase 12px e cor neutra conforme Design_System_Projuris
4. THE Sistema SHALL renderizar badges de status usando as variantes do Design_System_Projuris: "Em andamento" (info/primary), "Aguardando prazo" (warning), "Suspenso" (neutral), "Arquivado" (disabled/muted)
5. THE Sistema SHALL aplicar separador com borda inferior entre linhas conforme Design_System_Projuris

### Requirement 2: Seleção Individual de Processos

**User Story:** Como usuário, eu quero marcar checkboxes individuais em cada processo, para que eu possa selecionar quais processos receberão a ação em lote.

#### Acceptance Criteria

1. WHEN o usuário clica em um checkbox de processo, THE Sistema SHALL marcar o checkbox como selecionado
2. WHEN o usuário clica em um checkbox já selecionado, THE Sistema SHALL desmarcar o checkbox
3. WHEN um processo está selecionado, THE Sistema SHALL aplicar background de linha selecionada conforme token hover/selected do Design_System_Projuris
4. WHEN um ou mais processos estão selecionados, THE Sistema SHALL transicionar para o estado Seleção_Ativa

### Requirement 3: Exibição da Barra de Ações

**User Story:** Como usuário, eu quero ver uma barra de ações quando seleciono processos, para que eu saiba quantos processos estão selecionados e possa executar ações em lote.

#### Acceptance Criteria

1. WHEN há Seleção_Ativa, THE Sistema SHALL exibir a Barra_de_Ações entre o header da página e a tabela
2. THE Barra_de_Ações SHALL exibir o texto "{n} processos selecionados" no lado esquerdo, onde n é o número de processos marcados
3. THE Barra_de_Ações SHALL exibir um botão ghost "Limpar seleção" no lado direito
4. THE Barra_de_Ações SHALL exibir um botão primário "Ação em Lote" no lado direito
5. THE Barra_de_Ações SHALL aplicar estilo conforme componente de toolbar ou action-bar do Design_System_Projuris

### Requirement 4: Limpeza de Seleção

**User Story:** Como usuário, eu quero limpar todas as seleções de uma vez, para que eu possa recomeçar o processo de seleção rapidamente.

#### Acceptance Criteria

1. WHEN o usuário clica no botão "Limpar seleção", THE Sistema SHALL desmarcar todos os checkboxes de processos
2. WHEN todos os checkboxes são desmarcados, THE Sistema SHALL ocultar a Barra_de_Ações
3. WHEN todos os checkboxes são desmarcados, THE Sistema SHALL remover o background de linha selecionada de todos os processos
4. WHEN a limpeza é concluída, THE Sistema SHALL retornar ao estado Listagem_Padrão

### Requirement 5: Abertura do Dropdown de Ações

**User Story:** Como usuário, eu quero clicar no botão "Ação em Lote" e ver as opções disponíveis, para que eu possa escolher qual ação executar nos processos selecionados.

#### Acceptance Criteria

1. WHEN o usuário clica no botão "Ação em Lote", THE Sistema SHALL exibir um dropdown com duas opções: "Trocar advogado responsável" e "Encerrar contrato"
2. THE Sistema SHALL posicionar o dropdown abaixo do botão "Ação em Lote" alinhado à direita
3. THE Sistema SHALL aplicar estilo de dropdown conforme Design_System_Projuris com sombra nível 2
4. WHEN o usuário clica fora do dropdown, THE Sistema SHALL fechar o dropdown
5. THE Sistema SHALL transicionar para o estado de dropdown aberto

### Requirement 6: Seleção de Ação e Abertura do Modal de Confirmação

**User Story:** Como usuário, eu quero selecionar uma ação no dropdown e ver um modal de confirmação, para que eu possa revisar quais processos serão afetados antes de confirmar.

#### Acceptance Criteria

1. WHEN o usuário clica em "Trocar advogado responsável" ou "Encerrar contrato", THE Sistema SHALL fechar o dropdown
2. WHEN uma ação é selecionada, THE Sistema SHALL abrir o Modal_de_Confirmação
3. THE Modal_de_Confirmação SHALL exibir overlay com rgba(0,0,0,0.5)
4. THE Modal_de_Confirmação SHALL ter largura de 560px, sombra nível 3 e border-radius conforme Design_System_Projuris
5. THE Modal_de_Confirmação SHALL seguir o padrão de modal do Design_System_Projuris com Header, Body e Footer

### Requirement 7: Conteúdo do Modal de Confirmação

**User Story:** Como usuário, eu quero ver no modal de confirmação a lista de processos que serão afetados, para que eu possa validar minha seleção antes de prosseguir.

#### Acceptance Criteria

1. THE Modal_de_Confirmação SHALL exibir no header o ícone AlertCircle (warning) e o título da ação selecionada
2. THE Modal_de_Confirmação SHALL exibir o subtítulo "Você está prestes a aplicar esta ação em {n} processos:", onde n é o número de processos selecionados
3. THE Modal_de_Confirmação SHALL listar cada processo selecionado exibindo número do processo e nome da parte
4. THE Modal_de_Confirmação SHALL exibir no footer um botão "Cancelar" (outline/secondary) e um botão "Confirmar" (primary)
5. THE Modal_de_Confirmação SHALL aplicar espaçamento e tipografia conforme Design_System_Projuris

### Requirement 8: Cancelamento da Ação em Lote

**User Story:** Como usuário, eu quero cancelar a ação em lote no modal de confirmação, para que eu possa voltar à listagem sem aplicar nenhuma alteração.

#### Acceptance Criteria

1. WHEN o usuário clica no botão "Cancelar" no Modal_de_Confirmação, THE Sistema SHALL fechar o modal
2. WHEN o modal é fechado por cancelamento, THE Sistema SHALL manter a Seleção_Ativa inalterada
3. WHEN o modal é fechado por cancelamento, THE Sistema SHALL manter a Barra_de_Ações visível
4. WHEN o usuário clica no overlay fora do modal, THE Sistema SHALL fechar o modal como se fosse cancelamento

### Requirement 9: Execução da Ação em Lote

**User Story:** Como usuário, eu quero confirmar a ação em lote e ver o progresso da execução, para que eu saiba que o sistema está processando minha solicitação.

#### Acceptance Criteria

1. WHEN o usuário clica no botão "Confirmar" no Modal_de_Confirmação, THE Sistema SHALL transicionar para o estado Modal_de_Execução
2. THE Modal_de_Execução SHALL exibir no header o texto "Processando..." e o ícone Loader2 animado
3. THE Modal_de_Execução SHALL exibir uma barra de progresso linear no topo do body com height de 4px
4. THE Modal_de_Execução SHALL desabilitar os botões do footer com opacity reduzida durante a execução
5. THE Modal_de_Execução SHALL processar cada item sequencialmente com delay de 800ms via setTimeout

### Requirement 10: Feedback Visual por Item Durante Execução

**User Story:** Como usuário, eu quero ver o status de processamento de cada processo individualmente, para que eu possa acompanhar o progresso da operação em tempo real.

#### Acceptance Criteria

1. WHEN um processo está aguardando processamento, THE Sistema SHALL exibir o item sem ícone de status
2. WHEN um processo está sendo processado, THE Sistema SHALL exibir o ícone Loader2 com animação de spin ao lado do item
3. WHEN um processo é processado com sucesso, THE Sistema SHALL substituir o Loader2 pelo ícone CheckCircle2 (success)
4. WHEN um processo falha no processamento, THE Sistema SHALL substituir o Loader2 pelo ícone XCircle (error)
5. THE Sistema SHALL atualizar a barra de progresso linear proporcionalmente ao número de itens processados

### Requirement 11: Simulação de Resultados de Execução

**User Story:** Como desenvolvedor, eu quero que o sistema simule resultados realistas de execução, para que o protótipo demonstre cenários de sucesso e erro.

#### Acceptance Criteria

1. THE Sistema SHALL simular 75% dos processos com resultado de sucesso
2. THE Sistema SHALL simular 25% dos processos com resultado de erro
3. WHEN um processo falha, THE Sistema SHALL associar o motivo "Processo com audiência futura — ação bloqueada"
4. THE Sistema SHALL distribuir sucessos e erros de forma determinística baseada no índice do processo
5. THE Sistema SHALL aplicar o delay de 800ms por processo usando setTimeout

### Requirement 12: Exibição do Modal de Resultado

**User Story:** Como usuário, eu quero ver um resumo final da operação após a execução, para que eu saiba quantos processos foram atualizados com sucesso e quantos falharam.

#### Acceptance Criteria

1. WHEN todos os processos são processados, THE Sistema SHALL transicionar para o estado Modal_de_Resultado
2. THE Modal_de_Resultado SHALL exibir no header o ícone CheckCircle2 (success) e o texto "Operação concluída"
3. THE Modal_de_Resultado SHALL exibir um resumo com badge de sucesso indicando o número de processos bem-sucedidos
4. WHEN há erros, THE Modal_de_Resultado SHALL exibir um badge de erro indicando o número de processos que falharam
5. THE Modal_de_Resultado SHALL listar cada processo com seu ícone final (CheckCircle2 ou XCircle)

### Requirement 13: Detalhamento de Erros no Modal de Resultado

**User Story:** Como usuário, eu quero ver o motivo de falha para cada processo que apresentou erro, para que eu possa entender o que impediu a execução da ação.

#### Acceptance Criteria

1. WHEN um processo falhou, THE Modal_de_Resultado SHALL exibir o motivo do erro abaixo do número e nome do processo
2. THE Sistema SHALL aplicar cor de texto de erro conforme Design_System_Projuris para o motivo
3. THE Sistema SHALL aplicar tipografia menor (12px ou conforme DS) para o texto do motivo
4. WHEN um processo teve sucesso, THE Modal_de_Resultado SHALL exibir apenas o ícone de sucesso sem texto adicional

### Requirement 14: Fechamento do Modal de Resultado e Limpeza de Seleção

**User Story:** Como usuário, eu quero fechar o modal de resultado e voltar à listagem limpa, para que eu possa iniciar uma nova operação.

#### Acceptance Criteria

1. THE Modal_de_Resultado SHALL exibir no footer apenas um botão "Fechar" (primary)
2. WHEN o usuário clica no botão "Fechar", THE Sistema SHALL fechar o modal
3. WHEN o modal é fechado, THE Sistema SHALL desmarcar todos os checkboxes de processos
4. WHEN o modal é fechado, THE Sistema SHALL ocultar a Barra_de_Ações
5. WHEN o modal é fechado, THE Sistema SHALL retornar ao estado Listagem_Padrão

### Requirement 15: Layout da Aplicação

**User Story:** Como usuário, eu quero navegar em uma interface consistente com o Design System Projuris, para que a experiência seja familiar e profissional.

#### Acceptance Criteria

1. THE Sistema SHALL renderizar uma sidebar com 240px de largura e fundo conforme Design_System_Projuris
2. THE Sistema SHALL exibir na sidebar um menu estático com as opções: Processos (ativo), Contratos, Audiências, Documentos, Relatórios
3. THE Sistema SHALL renderizar um header com 64px de altura contendo logo Projuris, título e botão "Novo processo"
4. THE Sistema SHALL aplicar padding de 32px na área de conteúdo principal
5. THE Sistema SHALL renderizar a tabela dentro de um card com sombra nível 1 conforme Design_System_Projuris

### Requirement 16: Configuração Visual e Tokens do Design System

**User Story:** Como desenvolvedor, eu quero utilizar os tokens de design extraídos do Figma, para que o protótipo seja visualmente fiel ao Design System Projuris.

#### Acceptance Criteria

1. THE Sistema SHALL configurar Tailwind CSS com tokens de cor extraídos do Design_System_Projuris
2. THE Sistema SHALL utilizar a fonte Geist como fonte principal via fontsource ou CDN
3. THE Sistema SHALL aplicar tokens de espaçamento conforme Design_System_Projuris
4. THE Sistema SHALL aplicar valores de border-radius conforme Design_System_Projuris
5. THE Sistema SHALL utilizar ícones da biblioteca Lucide React

### Requirement 17: Responsividade e Suporte de Dispositivos

**User Story:** Como desenvolvedor, eu quero garantir que o protótipo funcione apenas em desktop, para que o escopo permaneça focado na experiência desktop.

#### Acceptance Criteria

1. THE Sistema SHALL suportar apenas resolução desktop com min-width de 1280px
2. THE Sistema SHALL aplicar layout fixo otimizado para desktop
3. THE Sistema SHALL não implementar breakpoints para mobile ou tablet

### Requirement 18: Gerenciamento de Estado da Aplicação

**User Story:** Como desenvolvedor, eu quero gerenciar o estado da aplicação usando React hooks nativos, para que o código permaneça simples e sem dependências externas de estado.

#### Acceptance Criteria

1. THE Sistema SHALL utilizar useState para gerenciar seleção de processos
2. THE Sistema SHALL utilizar useState ou useReducer para gerenciar estados do modal (fechado, confirmação, execução, resultado)
3. THE Sistema SHALL utilizar useState para gerenciar a ação selecionada (trocar advogado ou encerrar contrato)
4. THE Sistema SHALL utilizar useState para gerenciar o progresso de execução por item
5. THE Sistema SHALL não utilizar Redux ou outras bibliotecas de gerenciamento de estado global

### Requirement 19: Inicialização do Projeto React

**User Story:** Como desenvolvedor, eu quero inicializar o projeto usando Vite, para que o ambiente de desenvolvimento seja rápido e moderno.

#### Acceptance Criteria

1. THE Sistema SHALL ser criado usando o comando "npm create vite@latest" com template React + TypeScript
2. THE Sistema SHALL incluir Tailwind CSS configurado no projeto
3. THE Sistema SHALL incluir as dependências lucide-react e fontsource-geist (ou configuração de CDN)
4. THE Sistema SHALL executar em localhost via comando "npm run dev"
5. THE Sistema SHALL não exibir erros no console do navegador durante a execução

### Requirement 20: Dados Mockados de Processos

**User Story:** Como desenvolvedor, eu quero utilizar dados mockados fixos, para que o protótipo demonstre comportamento consistente sem necessidade de backend.

#### Acceptance Criteria

1. THE Sistema SHALL carregar exatamente 8 registros de processos mockados
2. THE Sistema SHALL incluir o processo "0012847-23.2023.8.26.0100" com parte "Maria Silva Santos", advogado "Dr. Carlos Mendes", status "Em andamento", data "12/03/2024"
3. THE Sistema SHALL incluir o processo "0098234-11.2022.8.26.0100" com parte "João Ferreira Lima", advogado "Dra. Ana Oliveira", status "Aguardando prazo", data "08/02/2024"
4. THE Sistema SHALL incluir o processo "0034521-09.2024.8.26.0100" com parte "Empresa ABC Ltda", advogado "Dr. Carlos Mendes", status "Em andamento", data "21/04/2024"
5. THE Sistema SHALL incluir o processo "0076543-44.2023.8.26.0100" com parte "Roberto Costa Jr.", advogado "Dr. Paulo Rocha", status "Suspenso", data "15/01/2024"
6. THE Sistema SHALL incluir o processo "0011092-77.2024.8.26.0100" com parte "Construtora XYZ S/A", advogado "Dra. Ana Oliveira", status "Em andamento", data "03/05/2024"
7. THE Sistema SHALL incluir o processo "0045678-22.2022.8.26.0100" com parte "Fernanda Almeida", advogado "Dr. Paulo Rocha", status "Aguardando prazo", data "27/11/2023"
8. THE Sistema SHALL incluir o processo "0089012-55.2023.8.26.0100" com parte "Transportes Sul Ltda", advogado "Dr. Carlos Mendes", status "Em andamento", data "09/03/2024"
9. THE Sistema SHALL incluir o processo "0023456-88.2024.8.26.0100" com parte "Claudio Barbosa", advogado "Dra. Ana Oliveira", status "Arquivado", data "14/04/2024"

### Requirement 21: Navegação Entre Estados da Interface

**User Story:** Como usuário, eu quero que a interface transite suavemente entre os 6 estados definidos, para que a experiência seja fluida e previsível.

#### Acceptance Criteria

1. THE Sistema SHALL implementar o Estado 1 (Listagem_Padrão) como estado inicial
2. THE Sistema SHALL transicionar para Estado 2 (Seleção_Ativa) quando um ou mais checkboxes são marcados
3. THE Sistema SHALL transicionar para Estado 3 (Dropdown aberto) quando o botão "Ação em Lote" é clicado
4. THE Sistema SHALL transicionar para Estado 4 (Modal_de_Confirmação) quando uma ação é selecionada no dropdown
5. THE Sistema SHALL transicionar para Estado 5 (Modal_de_Execução) quando o botão "Confirmar" é clicado
6. THE Sistema SHALL transicionar para Estado 6 (Modal_de_Resultado) quando todos os processos são processados
7. THE Sistema SHALL retornar ao Estado 1 (Listagem_Padrão) quando o Modal_de_Resultado é fechado

