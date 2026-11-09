---
trigger: always_on
description: Garantia obrigatória de formatação Prettier e validação ESLint antes de qualquer commit ou entrega de código.
---

# Formatação Obrigatória com Prettier e ESLint (Pre-Commit Gate)

O pipeline de CI do repositório (`.github/workflows/ci.yml`) reprova qualquer Pull Request cujos arquivos alterados apresentem divergências no Prettier ou avisos/erros no ESLint (`--max-warnings 0`).

## Regras Obrigatórias para o Agente (e Subagentes)

1. **Após criar ou editar qualquer arquivo `.ts`, `.tsx` ou `.mjs`:**
   Execute obrigatoriamente a formatação automática nos arquivos tocados:
   ```bash
   pnpm exec prettier --write <arquivos-alterados>
   ```

2. **Antes de realizar qualquer `git commit`, `git push` ou concluir uma entrega:**
   Valide todos os arquivos alterados na branch em relação à `origin/develop`:
   ```bash
   pnpm exec prettier --check <arquivos-alterados>
   pnpm exec eslint --max-warnings 0 <arquivos-alterados>
   ```

3. **Proibições Estritas:**
   - Nunca faça commit de código sem antes confirmar `All matched files use Prettier code style!`.
   - Nunca utilize `any` explícito (`@typescript-eslint/no-explicit-any`), variáveis não utilizadas (`@typescript-eslint/no-unused-vars`) ou comentários de supressão (`eslint-disable`, `@ts-ignore`, `@ts-expect-error`).
