# Plano do Projeto: MaintenanceOS (plan.md)

## Fases do Projeto (Framework BLAST)

### Fase 1: Blueprint [CONCLUÍDO]
- [x] O Piloto assume o Master Prompt (North Star, Integrações, Source of Truth, Intertravamentos).
- [x] Criar arquivos de constituição física (`plan.md`, `findings.md`, `gemini.md`).
- [x] Apresentar o resumo executivo das entidades relacionais de banco de dados.
- [x] Aguardar comando para transição à Fase 2 (Link) e 3 (Architect).

### Fase 2: Link [EM ANDAMENTO]
- [x] Configuração do servidor Supabase MCP.
- [x] Configuração do servidor NotebookLM MCP.
- [ ] Setup e Integração Auth (Supabase).
- [ ] Setup Storage de Arquivos (Fotos, PDFs).
- [ ] Validação de Conexões e Estruturas de Chaves.

### Fase 3: Architect [EM ANDAMENTO]
- [x] Estruturação do diretório de customSkills (/skills) e do agregador de context.
- [ ] Design das tabelas no banco de dados (SQL Schemas).
- [ ] Modelagem do RLS (Row Level Security) para o Filtro de Visibilidade.
- [ ] Implementação de Triggers e Functions (Alertas 30 min, Bloqueio de Concorrência, Transação Estoque).
- [ ] Lógica para Logs de Tempo (Timestamps para cálculo de Lead Time, Wrench e Downtime).

### Fase 4: Style [PENDENTE]
- [ ] Aplicação do Design Base do Front-end (Estilos, Cores, Componentes UI).
- [ ] App Mobile Responsivo para Técnicos (Interações rápidas).
- [ ] Dashboard Desktop Web para Liderança (Métricas e Analytics).

### Fase 5: Trigger [PENDENTE]
- [ ] Integração com IA e Banco Vetorial (Análise Preditiva e Diagnósticos).
- [ ] Testes de fluxo e intertravamento (Lado do Servidor e End-to-End).
- [ ] Implantação e Release de Versão.
