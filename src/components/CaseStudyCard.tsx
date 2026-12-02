import React from "react";
import { Bot, Cpu, LineChart, ShieldCheck } from "lucide-react";
import type { ProjectCard } from "../data/portfolio.schema";
import { SectionHeader } from "./SectionHeader";
import { ScrollReveal } from "./ScrollReveal";
import { SpotlightCard } from "./SpotlightCard";

const getProjectIcon = (category: string) => {
  if (category === "IA Generativa") {
    return <Bot className="h-5 w-5" />;
  }
  if (category === "Dados & Estatística") {
    return <LineChart className="h-5 w-5" />;
  }
  if (category === "Software & IoT") {
    return <Cpu className="h-5 w-5" />;
  }
  return <ShieldCheck className="h-5 w-5" />;
};

const ProjectHighlight = ({ text }: { text: string }) => {
  return (
    <li className="flex items-start gap-2.5 text-xs leading-relaxed text-gray-600 sm:text-sm">
      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-black" />
      <span>{text}</span>
    </li>
  );
};

const ProjectStackBadge = ({ name }: { name: string }) => {
  return (
    <span className="rounded-full bg-zinc-100 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-gray-800">
      {name}
    </span>
  );
};

export const ProjectCardItem = ({ project }: { project: ProjectCard }) => {
  const primaryMetric = project.metrics[0];

  return (
    <SpotlightCard className="group h-full rounded-[1.6rem] border border-gray-200 bg-white/95 p-7 hover:-translate-y-1 hover:border-black hover:shadow-[0_14px_34px_rgba(0,0,0,0.07)]">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="rounded-xl bg-zinc-100 p-2.5 text-black transition-colors duration-300 group-hover:bg-black group-hover:text-white">
            {getProjectIcon(project.category)}
          </div>
          {primaryMetric && (
            <div className="rounded-full border border-gray-200 bg-white px-3 py-1 font-mono text-xs font-semibold text-black shadow-2xs">
              {primaryMetric.label}: {primaryMetric.value}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <h3 className="text-[1.35rem] font-bold tracking-tight text-black">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-gray-600">
            {project.shortDescription}
          </p>
        </div>

        <ul className="space-y-2 pt-1">
          {project.highlights.map((item) => (
            <ProjectHighlight key={item} text={item} />
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-gray-100 pt-5">
        {project.stack.map((tech) => (
          <ProjectStackBadge key={tech} name={tech} />
        ))}
      </div>
    </SpotlightCard>
  );
};

export const ProjectsSection = ({ projects }: { projects: ProjectCard[] }) => {
  return (
    <section
      id="projects"
      className="flex min-h-screen flex-col justify-center space-y-10 py-20"
    >
      <ScrollReveal>
        <SectionHeader
          badge="Portfólio em Ação"
          title="Projetos em Destaque"
          subtitle="Aplicações de ponta a ponta integrando IA generativa, microsserviços na borda e modelagem estatística."
        />
      </ScrollReveal>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 sm:gap-8">
        {projects.map((project, index) => (
          <ScrollReveal
            key={project.id}
            delayMs={index * 70}
            className="h-full"
          >
            <ProjectCardItem project={project} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};

export const CaseStudyCard = ProjectCardItem;
