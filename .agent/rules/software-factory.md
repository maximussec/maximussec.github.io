---
trigger: always_on
description: Ativação permanente do harness Software Factory (políticas, ADRs e regras arquiteturais do repositório).
---

# Harness Software Factory — Sempre Ativo

O **Software Factory** (`.software-factory/` e `docs/architecture-decisions.md`) é o harness arquitetural obrigatório deste repositório e deve ser respeitado em **todas** as tarefas, sem exceção:

## 1. Regras Arquiteturais Inegociáveis (L0 / L1 / L6)

1. **`REPO_NO_PRISMA_IN_ROUTES` (ADR-001 / ADR-002):**
   - Route handlers (`src/app/api/**/route.ts`) **nunca** podem importar ou chamar `@/src/infra/data/prisma` diretamente.
   - Toda consulta ou mutação Prisma deve residir exclusivamente em `src/infra/modules/<feature>/*.service.ts`.
   - Route handlers cuidam apenas de: autenticação/autorização, validação de entrada (Zod), chamada ao service e retorno HTTP.

2. **`REPO_USE_APP_ERROR` (ADR-003):**
   - É estritamente proibido retornar `NextResponse.json(...)` diretamente dentro de blocos `catch` nos route handlers.
   - Services devem lançar instâncias de `AppError` (`NotFoundError`, `ValidationError`, `ConflictError`, `UnauthorizedError`, `ForbiddenError`) de `src/lib/errors/AppError.ts`.
   - Todo bloco `catch (error)` em `src/app/api/**/route.ts` deve delegar para `return handleError(error)` de `src/lib/errors/errorHandler.ts`.

3. **Validação com Zod (ADR-004):**
   - Schemas de entrada vivem em `src/infra/modules/<feature>/<feature>.schema.ts` utilizando `zod` (não adicionar `valibot` em módulos novos).
   - A validação ocorre no route handler antes de invocar o service.

4. **Proteção de Guardrails (`L1.NO_BLANKET_SUPPRESSION` / `L2.POLICY_ONLY_TIGHTENS`):**
   - Proibido usar `@ts-ignore`, `@ts-expect-error`, `eslint-disable` ou `any` para silenciar erros.
   - Nunca afrouxe regras em `.software-factory/policy.yaml` nem aumente contadores de `ratchet` para fazer o build passar.

## 2. Skills do Software Factory Associadas

Sempre que aplicável durante o ciclo de desenvolvimento, acione as skills do harness em `.agent/skills/`:
- **`factory-triage`** (`.agent/skills/factory-triage/SKILL.md`): Ao investigar ou corrigir violações arquiteturais e relatórios do Software Factory.
- **`factory-author`** (`.agent/skills/factory-author/SKILL.md`): Ao transformar novos requisitos ou convenções recorrentes em regras verificáveis.
- **`factory-evidence`** (`.agent/skills/factory-evidence/SKILL.md`): Ao fechar fases que exigem comprovação de gate L3.
- **`factory-init`** (`.agent/skills/factory-init/SKILL.md`): Ao atualizar decisões arquiteturais em `.software-factory/answers.yaml`.
