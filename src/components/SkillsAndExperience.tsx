import React from "react";
import { Sparkles, Code2, Database, Cloud } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { ScrollReveal } from "./ScrollReveal";
import { SpotlightCard } from "./SpotlightCard";

interface ExpertiseGroup {
  title: string;
  icon: React.ReactNode;
  description: string;
  items: string[];
}

const EXPERTISE_GROUPS: ExpertiseGroup[] = [
  {
    title: "IA Generativa & ML",
    icon: <Sparkles className="h-5 w-5" />,
    description: "Modelos de linguagem, engenharia de prompts e RAG.",
    items: [
      "Amazon Bedrock",
      "LLMs & RAG",
      "Prompt Engineering",
      "Sistemas Multiagentes",
    ],
  },
  {
    title: "Linguagens",
    icon: <Code2 className="h-5 w-5" />,
    description: "Linguagens de backend, frontend e tipagem estrita.",
    items: ["Python", "TypeScript", "SQL", "C"],
  },
  {
    title: "Frameworks & Dados",
    icon: <Database className="h-5 w-5" />,
    description: "Ecossistema moderno de aplicações e modelagem estatística.",
    items: ["Next.js & React", "Node.js", "Pandas & SciPy", "Scikit-Learn"],
  },
  {
    title: "Cloud & Infra",
    icon: <Cloud className="h-5 w-5" />,
    description:
      "Contêineres, bancos de dados e ambientes de nuvem resilientes.",
    items: [
      "AWS Cloud",
      "Docker & Compose",
      "PostgreSQL & Redis",
      "Cloudflare & Git",
    ],
  },
];

const SkillPill = ({ name }: { name: string }) => {
  return (
    <div className="inline-flex cursor-default items-center gap-2 rounded-xl border border-gray-200 bg-zinc-50/80 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-gray-800 transition-colors duration-300 hover:border-black hover:bg-black hover:text-white">
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-40" />
      <span>{name}</span>
    </div>
  );
};

const ExpertiseCard = ({ group }: { group: ExpertiseGroup }) => {
  return (
    <SpotlightCard className="h-full rounded-3xl border border-gray-200 bg-white/95 p-7 hover:-translate-y-1 hover:border-black hover:shadow-[0_14px_34px_rgba(0,0,0,0.07)]">
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-black p-2 text-white">{group.icon}</div>
          <h3 className="text-xl font-bold tracking-tight text-black">
            {group.title}
          </h3>
        </div>
        <p className="text-xs leading-relaxed text-gray-500">
          {group.description}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2 pt-2">
        {group.items.map((item) => (
          <SkillPill key={item} name={item} />
        ))}
      </div>
    </SpotlightCard>
  );
};

export const SkillsAndExperience = () => {
  return (
    <section
      id="expertise"
      className="flex min-h-screen flex-col justify-center space-y-10 py-20"
    >
      <ScrollReveal>
        <SectionHeader
          badge="Habilidades & Ferramentas"
          title="Competências Técnicas"
          subtitle="Domínio técnico estruturado em Inteligência Artificial Generativa, Engenharia de Software e Nuvem."
        />
      </ScrollReveal>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {EXPERTISE_GROUPS.map((group, index) => (
          <ScrollReveal
            key={group.title}
            delayMs={index * 70}
            className="h-full"
          >
            <ExpertiseCard group={group} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};
