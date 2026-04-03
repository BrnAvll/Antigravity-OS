# Constituição do Projeto: MaintenanceOS (gemini.md)

## 1. North Star (Objetivo Singular)
Construir um software full-stack de gerenciamento de Ordens de Serviço (OS) para o setor de manutenção industrial. O sistema terá uma interface mobile responsiva para os técnicos e um painel desktop analítico para a liderança. O diferencial central será o controle granular e automatizado do fluxo de tempo de parada, restrições lógicas de concorrência de execução e hierarquia rigorosa de status.

## 2. Integrações (Links)
- **Versionamento de Código:** Conexão com Github a fim de salvar versões diferentes do software e atualizações.
- **Banco de Dados Relacional (Supabase):** Para dados estruturados (cadastros, logs de tempo e OS).
- **Armazenamento de Mídia:** Para fotos do reparo, fotos de máquinas, e anexos em PDF.
- **Inteligência Artificial / Banco Vetorial:** Para diagnósticos preditivos e análise de falhas futuras.

## 3. Fonte da Verdade e Esquema de Dados (Source of Truth)

### Módulo Cadastros Base
- **Turnos de Trabalho:** Identificação do Nome do Turno, Horário de Início e Término, com suporte lógico para turnos que cruzam a meia-noite.
- **Usuários:** Nome completo, Matrícula, E-mail, Telefone. URL da Foto. Vínculo ao setor, Nível de Acesso (Solicitante, Técnico, Líder, Administrador), e Turno Vinculado. Deleção via Soft Delete.
- **Máquinas:** Hierarquia em Nível 1 (Divisão), Nível 2 (Máquina/Equipamento), e Nível 3 (Subcategoria/Componente). Armazenamento de links do Storage para fotos e manuais em PDF. Status Operacional.

### Módulo Ordem de Serviço
- **Cabeçalho:** ID da OS, Usuário Solicitante, Máquina/Equipamento. Tipologia: Melhoria, Preventiva, Preditiva, Corretiva, Setup. Status: Aberta -> Em Andamento -> Pausada -> Finalizada (Aguardando Aceite) -> Encerrada. Datas imutáveis de criação e datas editáveis de realização para retroatividade.
- **Recursos Humanos:** Permite alocar até 5 técnicos simultaneamente na mesma OS com rastreabilidade de ações.
- **Logs de Tempo:** O sistema usará uma tabela de eventos (Timestamps) para calcular o Tempo da OS (Lead Time), Tempo de Reparo (Wrench Time), e Tempo de Máquina Parada (Downtime).
- **Recursos Físicos:** Campos para Peças de Estoque, Peças Avulsas e Serviços de Terceiros.

### Módulo Estoque
- **Catálogo Base:** Código interno, Part Number, Nome da Peça. Categorização, Localização Física, Quantidade Atual, Estoque Mínimo/Máximo, e Preço.
- **Movimentação:** Toda entrada ou saída gera um registro imutável com Data, Quantidade, Tipo e Usuário. Saídas devem ser vinculadas ao ID da OS e à Máquina.

## 4. Fluxo de Operação e Intertravamentos (Regras de Ouro)
- **Filtro de Visibilidade e Sincronia:** Solicitantes veem apenas máquinas de sua Divisão. Abertura de OS dispara notificação apenas para o turno ativo da Manutenção cruzando o timestamp com a tabela de Turnos.
- **Notificação e Handshake:** Técnicos devem "Confirmar Recebimento", gerando retorno ao solicitante (suprimido se o criador for da manutenção).
- **Bloqueio Lógico de Concorrência:** Para iniciar uma "Manutenção Corretiva", o técnico é obrigado a pausar qualquer outra "Manutenção Corretiva" em andamento.
- **Trigger de Escalada:** Edge Function monitora OS do tipo "Manutenção Corretiva". A cada 30 minutos contínuos, dispara alerta de máquina parada ao Solicitante e ao Líder.
- **Encerramento e Reabertura:** O técnico finaliza a OS e congela o tempo. O status "Encerrada" só é atingido com o aceite do Solicitante original. OS Encerrada é selada, podendo ser reaberta apenas pelo Técnico, Líder ou Supervisor.
- **Intertravamento de Estoque:** A baixa real ocorre quando a OS transita para "Encerrada". O sistema proíbe lógicamente saída com saldo negativo. Rotina em background dispara notificação se a quantidade atingir o Estoque Mínimo.

## 5. Regras de Comportamento Arquitetural (Behavior Rules)
- **Regra Data-First:** Desenhe, valide e documente o esquema JSON e as tabelas SQL, mapeando os relacionamentos e as regras de bloqueio (triggers de concorrência e retroatividade), antes de gerar qualquer código Front-end.
- **Modularidade:** Isole os intertravamentos lógicos de estado e os cronômetros no back-end, garantindo que o front-end mobile apenas consuma essas APIs de forma otimizada e responsiva.
