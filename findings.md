# Registro de Achados, Pesquisas e Restrições (findings.md)

## Restrições e Premissas Arquiteturais Base
- **Filosofia do Sistema:** Foi adotado o framework BLAST com um modelo de agentes paralelos.
- **Data-First:** Regra estrita de criar e validar todo o esqueleto em SQL/JSON (schema, relacionamentos e lógicas de bloqueio) *antes* do front-end.
- **Log de Tempos no DB:** O tempo de máquina parada (Downtime) e tempo real de manutenção (Wrench Time) deverão usar um mecanismo imutável de log de eventos no backend (event sourcing local de timestamps) para cálculo seguro, com triggers de alertas que exigirão validação por Edge Functions.
- **Bloqueio de Corretiva:** A limitação de concorrência onde um técnico não pode estar atuando em mais de uma "Manutenção Corretiva" ao mesmo tempo demandará um intertravamento transacional severo e verificação na inserção/update de status de Ordens de Serviço.
- **Soft Delete:** A tabela de Usuários exigirá remoção via Soft Delete, exigindo que visualizações e JOINs nas queries fiquem atentos à filtragem de usuários inativos para novos relacionamentos.
- **Turnos:** A validação de limites de tempo cruzando à meia-noite precisa de uma lógica de compensação de dia para o cálculo das notificações cruzadas.

## Logs de Implementações / Bug Tracking
- **(Aguardando o início das implementações e descoberta de vulnerabilidades / resoluções durante a fase Link & Architect).*

## Resultados de Integração / Testes
- **(Resultados futuros do trigger validation no Supabase ficarão documentados aqui).*
