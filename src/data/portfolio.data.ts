import { PortfolioSchema, type PortfolioData } from "./portfolio.schema";

const rawPortfolioData: PortfolioData = {
  profile: {
    greeting: "Olá! Prazer em te ver por aqui.",
    name: "Alexandre Maximus",
    role: "Engenharia de Software, Dados & IA Generativa",
    bio: "Sou estudante de Sistemas de Informação no IFAL e certificado AWS (Cloud Practitioner e AI Practitioner). Gosto de tirar ideias do papel construindo sistemas bem estruturados, aplicando IA generativa e análise de dados para resolver problemas reais.",
    avatarUrl: "/avatar.jpg",
    location: "Arapiraca, AL",
    email: "alexandre.maximus.dev@outlook.com",
    phone: "(82) 99990-3526",
    linkedinUrl: "https://br.linkedin.com/in/alexandre-maximus-6a2455357",
    githubUrl: "https://github.com/maximussec",
    education: {
      institution: "Instituto Federal de Alagoas (IFAL)",
      degree: "Bacharelado em Sistemas de Informação",
      period: "2025 — 2028 (Previsão)",
      focus:
        "Algoritmos, Estruturas de Dados, Bancos de Dados, Redes e Estatística Aplicada.",
    },
  },
  certifications: [
    {
      code: "AIF-C01",
      name: "AWS Certified AI Practitioner",
      issuer: "Amazon Web Services (AWS)",
      year: "2026",
      summary:
        "Certificação oficial em Inteligência Artificial Generativa, Modelos de Fundação (Amazon Bedrock), Prompt Engineering e IA Responsável na nuvem AWS.",
      tags: [
        "Amazon Bedrock",
        "LLMs & GenAI",
        "Prompt Engineering",
        "RAG",
        "IA Responsável",
      ],
    },
    {
      code: "CLF-C02",
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services (AWS)",
      year: "2026",
      summary:
        "Certificação oficial em fundamentos de computação em nuvem AWS, arquitetura cloud, segurança e conformidade (IAM e Modelo de Responsabilidade Compartilhada), faturamento e serviços essenciais.",
      tags: [
        "AWS Cloud",
        "IAM & Segurança",
        "EC2, S3 & Lambda",
        "Arquitetura Cloud",
        "FinOps & Billing",
      ],
    },
  ],
  projects: [
    {
      id: "multi-agent-genai",
      title: "Plataforma Multiagente de Estudos & GenAI",
      category: "IA Generativa",
      shortDescription:
        "Sistema com 4 agentes de IA especializados (Mentor, Resumidor, Avaliador e Questionador) que gera resumos, avalia entregas e cria simulados no padrão AWS.",
      highlights: [
        "Orquestração de múltiplos agentes com papéis independentes.",
        "Uso de Few-Shot, Chain-of-Thought e validação JSON para evitar alucinações.",
        "Automação em Python para transformar notas em plataformas interativas.",
      ],
      metrics: [
        { label: "Arquitetura", value: "4 Agentes" },
        { label: "Saídas", value: "JSON Estrito" },
      ],
      stack: ["Python", "LLMs", "Amazon Bedrock", "Prompt Engineering", "JSON"],
    },
    {
      id: "espaco-4-0-edge-iot",
      title: "Espaço 4.0 — Gestão & Biometria IoT",
      category: "Software & IoT",
      shortDescription:
        "Plataforma web e servidor local (Raspberry Pi + Docker) integrada a leitor biométrico ESP32 para controle de presença e inventário do laboratório do IFAL.",
      highlights: [
        "Funciona 100% offline mesmo quando a internet do campus cai.",
        "Arquitetura Hexagonal desacoplada com validação Zod e cache no Redis.",
        "Acesso externo seguro via túnel Cloudflare Zero Trust sem abrir portas.",
      ],
      metrics: [
        { label: "Resposta Local", value: "< 1 ms" },
        { label: "Resiliência", value: "100% Offline" },
      ],
      stack: [
        "Next.js",
        "TypeScript",
        "PostgreSQL",
        "Redis",
        "Docker",
        "ESP32 (C++)",
      ],
    },
    {
      id: "poisson-accident-modeling",
      title: "Modelagem Preditiva de Sinistros (BR-101)",
      category: "Dados & Estatística",
      shortDescription:
        "Análise estatística dos microdados da PRF (DATATRAN) usando Processo de Poisson para apoiar o dimensionamento de equipes de resgate em Alagoas.",
      highlights: [
        "Estratificação entre dias normais e períodos de chuva/feriados.",
        "Identificação de aumento de 77% no risco diário em períodos sazonais.",
        "Validação matemática com Teste Qui-Quadrado e critério de Cochran.",
      ],
      metrics: [
        { label: "Risco Sazonal", value: "+77%" },
        { label: "Aderência (p)", value: "> 0,57" },
      ],
      stack: ["Python", "Pandas", "NumPy", "SciPy", "Scikit-Learn"],
    },
    {
      id: "code-governance-automation",
      title: "Governança de Código & Qualidade Contínua",
      category: "Software & IoT",
      shortDescription:
        "Estrutura arquitetural para automação de testes de mutação, garantia de baixa complexidade ciclomática e integridade de contratos.",
      highlights: [
        "Testes de mutação demonstrando acionamento ativo de regras de qualidade.",
        "Teto de complexidade ciclomática verificado via análise estática de AST.",
        "Hash locking determinístico (SHA-256) de artefatos gerados em build.",
      ],
      metrics: [
        { label: "Regras Ativas", value: "20 Gates" },
        { label: "Qualidade", value: "0 Debt" },
      ],
      stack: ["TypeScript", "Next.js", "Zod", "Vitest", "ESLint", "Prettier"],
    },
  ],
  skillGroups: [
    {
      category: "IA Generativa & Dados",
      description: "Modelos de linguagem, engenharia de prompts e estatística.",
      items: [
        "LLMs & Foundation Models",
        "Amazon Bedrock",
        "Prompt Engineering",
        "Sistemas Multiagentes",
        "RAG",
        "Pandas & NumPy",
        "SciPy & Scikit-Learn",
      ],
    },
    {
      category: "Desenvolvimento de Software",
      description: "Construção de APIs, interfaces modernas e banco de dados.",
      items: [
        "Python",
        "TypeScript",
        "Node.js",
        "Next.js & React",
        "SQL & PostgreSQL",
        "Zod",
        "Arquitetura Hexagonal",
        "Git & GitHub",
      ],
    },
    {
      category: "Cloud, Infra & Suporte",
      description: "Containers, nuvem AWS, redes e resolução de problemas.",
      items: [
        "AWS Cloud",
        "Docker & Compose",
        "Redis (Cache/Rate Limit)",
        "Cloudflare Zero Trust",
        "Linux & Windows",
        "Troubleshooting",
      ],
    },
  ],
  experiences: [
    {
      company: "Prefeitura Municipal de Arapiraca",
      role: "Estagiário de TI (Secretaria de Educação)",
      location: "Arapiraca, AL",
      period: "Abr 2026 — Atual",
      summary:
        "Suporte técnico, diagnóstico de redes/hardware e gestão de acessos no laboratório Arapiraquinha, além de ministrar aulas de introdução à tecnologia para alunos do ensino fundamental.",
      tags: [
        "Suporte Técnico",
        "Redes & Hardware",
        "Didática",
        "Linux/Windows",
      ],
    },
    {
      company: "AeC — Centro de Contatos",
      role: "Analista de Suporte / Atendimento",
      location: "Arapiraca, AL",
      period: "Abr 2025 — Jul 2025",
      summary:
        "Atendimento técnico inicial, investigação de problemas de clientes, registro estruturado em CRM e acompanhamento de metas de qualidade (TMA e SLA).",
      tags: ["Troubleshooting", "CRM", "Métricas & SLA", "Comunicação"],
    },
  ],
};

export const portfolioData: PortfolioData =
  PortfolioSchema.parse(rawPortfolioData);
