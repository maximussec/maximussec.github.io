---
trigger: always_on
description: Roteamento automático de modelos via subagentes conforme a complexidade da tarefa (arquitetura vs. escrita de código).
---

# Roteamento de Modelos por Tipo de Tarefa

Sempre avalie a natureza da tarefa antes de executá-la e utilize subagentes (`invoke_subagent`) para otimizar custo, velocidade e profundidade de raciocínio:

1. **Tarefas de Alta Complexidade (Arquitetura, Design e Decisões Críticas) -> Modelo `pro`**
   - **Escopo:** Definição de arquitetura (ADRs, Software Factory), desenho de contratos entre módulos, modelagem de banco de dados (Prisma schemas/migrations), análise de segurança/autorização e diagnóstico de bugs complexos.
   - **Ação:** Execute diretamente se o agente principal já estiver em um modelo avançado ou delegue para `invoke_subagent` com `Model: "pro"`.

2. **Tarefas de Baixa/Média Complexidade (Escrita de Código, Testes e Ajustes Mecânicos) -> Modelo `flash` / `flash_lite`**
   - **Escopo:** Implementação de código já especificado em um plano, criação/ajuste de testes unitários (`.spec.ts`), correções de lint/tipagem, ajustes de UI/microcopy e formatação.
   - **Ação:** Delegue a execução para `invoke_subagent` (`TypeName: "self"`) especificando explicitamente `Model: "flash"` (ou `Model: "flash_lite"` para tarefas puramente mecânicas).
