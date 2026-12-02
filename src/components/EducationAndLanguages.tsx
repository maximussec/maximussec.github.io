import React from "react";
import { GraduationCap, Award, Globe } from "lucide-react";
import type { Education } from "../data/portfolio.schema";
import { SectionHeader } from "./SectionHeader";
import { ScrollReveal } from "./ScrollReveal";
import { SpotlightCard } from "./SpotlightCard";

interface LanguageItem {
  name: string;
  level: string;
  color: string;
}

const LANGUAGES: LanguageItem[] = [
  { name: "Português", level: "Nativo", color: "bg-[#22c55e]" },
  { name: "Inglês", level: "Avançado", color: "bg-[#3b82f6]" },
  { name: "Espanhol", level: "Intermediário", color: "bg-[#eab308]" },
];

const EducationTimelineItem = ({
  icon,
  degree,
  institution,
  badge,
  description,
}: {
  icon: React.ReactNode;
  degree: string;
  institution: string;
  badge: string;
  description: string;
}) => {
  return (
    <div className="relative space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {icon}
          <h3 className="text-lg font-bold text-black">{degree}</h3>
        </div>
        <span className="rounded bg-zinc-100 px-2.5 py-1 font-mono text-xs font-semibold text-gray-700">
          {badge}
        </span>
      </div>
      <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
        {institution}
      </p>
      <p className="text-sm leading-relaxed text-gray-600">{description}</p>
    </div>
  );
};

const LanguageCard = ({ lang }: { lang: LanguageItem }) => {
  return (
    <SpotlightCard className="rounded-2xl border border-gray-200 bg-white/95 px-6 py-4 hover:-translate-y-0.5 hover:border-black hover:shadow-[0_10px_28px_rgba(0,0,0,0.07)]">
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-3">
          <span className={`h-2.5 w-2.5 rounded-full ${lang.color}`} />
          <span className="text-base font-bold text-black">{lang.name}</span>
        </div>
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-gray-500">
          {lang.level}
        </span>
      </div>
    </SpotlightCard>
  );
};

export const EducationAndLanguages = ({
  education,
}: {
  education: Education;
}) => {
  return (
    <section
      id="education"
      className="flex min-h-screen flex-col justify-center space-y-10 py-20"
    >
      <ScrollReveal>
        <SectionHeader
          badge="Base Acadêmica & Fluência"
          title="Formação & Idiomas"
          subtitle="Fundamentos sólidos em computação pelo IFAL, certificações oficiais na AWS e competência linguística."
        />
      </ScrollReveal>

      <div className="grid grid-cols-1 gap-x-20 gap-y-12 md:grid-cols-2">
        {/* Esquerda: Educação */}
        <ScrollReveal delayMs={70}>
          <div className="space-y-8 border-l-2 border-black pl-6">
            <EducationTimelineItem
              icon={<GraduationCap className="h-5 w-5 text-black" />}
              degree={education.degree}
              institution={education.institution}
              badge="Previsão Dezembro 2028"
              description={education.focus}
            />

            <EducationTimelineItem
              icon={<Award className="h-5 w-5 text-black" />}
              degree="AWS Certified AI Practitioner (AIF-C01)"
              institution="Amazon Web Services (AWS)"
              badge="Emitida em 2026"
              description="Validação em Modelos de Fundação (Amazon Bedrock), Engenharia de Prompts, RAG e Governança de IA."
            />

            <EducationTimelineItem
              icon={<Award className="h-5 w-5 text-black" />}
              degree="AWS Certified Cloud Practitioner (CLF-C02)"
              institution="Amazon Web Services (AWS)"
              badge="Emitida em 2026"
              description="Fundamentos de arquitetura em nuvem AWS, segurança (IAM), faturamento e serviços essenciais de cloud."
            />
          </div>
        </ScrollReveal>

        {/* Direita: Idiomas */}
        <div className="space-y-4">
          <ScrollReveal delayMs={110}>
            <div className="flex items-center gap-2 pb-1 text-xs font-bold uppercase tracking-widest text-gray-400">
              <Globe className="h-4 w-4 text-black" />
              <span>Fluência & Comunicação</span>
            </div>
          </ScrollReveal>
          {LANGUAGES.map((lang, index) => (
            <ScrollReveal key={lang.name} delayMs={140 + index * 70}>
              <LanguageCard lang={lang} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
