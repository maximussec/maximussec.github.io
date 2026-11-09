# Alexandre Maximus — Portfolio & Architecture Showcase

Portfólio técnico e catálogo de engenharia de software, inteligência artificial generativa (GenAI), sistemas multiagentes e computação em borda (Edge IoT).

Construído com Next.js (App Router) em modo Static Export (`output: 'export'`) para hospedagem resiliente no GitHub Pages, com tipagem estrita Zod e governança do harness **Software Factory**.

---

## Estudos de Caso em Destaque

1. **Plataforma Multiagente de IA Generativa & Avaliação Técnica:** Orquestração de 4 agentes especializados (Mentor, Resumidor, Avaliador e Questionador) com validação determinística de saídas e motor de simulados AWS AIF-C01.
2. **Espaço 4.0 — Plataforma de Gestão, Edge Computing & IoT:** Sistema em borda conteinerizado (Raspberry Pi 4 + ESP32 biométrico) com alta disponibilidade offline em LAN (< 1ms) e túneis Cloudflare Zero Trust.
3. **Modelagem Estocástica de Sinistros Rodoviários (BR-101/AL):** Pipeline probabilístico sobre microdados da PRF (DATATRAN) via Processo Pontual de Poisson estratificado e validação estatística por Teste Qui-Quadrado.

---

## Certificação em Destaque

- **AWS Certified AI Practitioner (AIF-C01)** — Amazon Web Services (AWS)
  - Amazon Bedrock & Foundation Models
  - Prompt Engineering (Few-Shot, Chain-of-Thought)
  - Retrieval-Augmented Generation (RAG) & Vector Embeddings
  - Mitigação de Alucinações & Avaliação de Modelos
  - IA Responsável, Segurança & Governança Cloud

---

## Arquitetura & Stack Tecnológica

- **Framework:** Next.js 15 (App Router, React Server Components estáticos)
- **Estilização:** Tailwind CSS v4 (Design System escuro técnico sóbrio)
- **Tipagem & Contratos:** TypeScript (Strict Mode) + Zod
- **Ícones:** Lucide React
- **Governança:** Software Factory (`sf`) — Limite de complexidade ciclomática <= 4, proibição de supressões ou escape hatches, proibição de fetch dentro de efeitos.

---

## Comandos do Projeto

```bash
# Instalação de dependências
pnpm install

# Execução em ambiente de desenvolvimento
pnpm dev

# Testes unitários de contrato e validação Zod
pnpm test

# Build estático para GitHub Pages (gera pasta out/)
pnpm build

# Verificação de formatação e linting
pnpm exec prettier --check "src/**/*.{ts,tsx}" "*.{ts,mjs,json,md}"
pnpm exec eslint --max-warnings 0 "src/**/*.{ts,tsx}"

# Validação do harness Software Factory
sf verify
sf check
```
