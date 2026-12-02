import React from "react";
import { Award, Briefcase, Calendar, MapPin } from "lucide-react";
import type { Certification, Experience } from "../data/portfolio.schema";
import { SectionHeader } from "./SectionHeader";
import { ScrollReveal } from "./ScrollReveal";
import { SpotlightCard } from "./SpotlightCard";

const TagBadge = ({ name }: { name: string }) => {
  return (
    <span className="rounded-full bg-zinc-100 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-gray-800">
      {name}
    </span>
  );
};

const ExperienceCardItem = ({ experience }: { experience: Experience }) => {
  return (
    <SpotlightCard className="h-full rounded-[1.6rem] border border-gray-200 bg-white/95 p-7 hover:-translate-y-1 hover:border-black hover:shadow-[0_14px_34px_rgba(0,0,0,0.07)]">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="rounded-xl bg-zinc-100 p-2 text-black">
            <Briefcase className="h-5 w-5" />
          </div>
          <div className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-gray-500">
            <Calendar className="h-3.5 w-3.5 text-gray-400" />
            <span>{experience.period}</span>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold tracking-tight text-black">
            {experience.role}
          </h3>
          <p className="mt-0.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
            <span>{experience.company}</span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {experience.location}
            </span>
          </p>
        </div>

        <p className="text-sm leading-relaxed text-gray-600">
          {experience.summary}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-gray-100 pt-4">
        {experience.tags.map((tag) => (
          <TagBadge key={tag} name={tag} />
        ))}
      </div>
    </SpotlightCard>
  );
};

const CertificationCardItem = ({
  certification,
}: {
  certification: Certification;
}) => {
  return (
    <SpotlightCard className="h-full rounded-[1.6rem] border border-gray-200 bg-white/95 p-7 hover:-translate-y-1 hover:border-black hover:shadow-[0_14px_34px_rgba(0,0,0,0.07)]">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="rounded-xl bg-black p-2 text-white">
            <Award className="h-5 w-5" />
          </div>
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-black">
            {certification.code} • {certification.year}
          </span>
        </div>

        <div>
          <h3 className="text-xl font-bold tracking-tight text-black">
            {certification.name}
          </h3>
          <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-gray-500">
            {certification.issuer}
          </p>
        </div>

        <p className="text-sm leading-relaxed text-gray-600">
          {certification.summary}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-gray-100 pt-4">
        {certification.tags.map((tag) => (
          <TagBadge key={tag} name={tag} />
        ))}
      </div>
    </SpotlightCard>
  );
};

export const CertificationBanner = ({
  certifications,
  experiences,
}: {
  certifications: Certification[];
  experiences: Experience[];
}) => {
  return (
    <section
      id="experience"
      className="flex min-h-screen flex-col justify-center space-y-10 py-20"
    >
      <ScrollReveal>
        <SectionHeader
          badge="Trajetória & Credenciais"
          title="Experiência & Certificações"
          subtitle="Vivência prática em infraestrutura e operações aliada a certificações oficiais em nuvem e inteligência artificial na AWS."
        />
      </ScrollReveal>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 sm:gap-8">
        {experiences.map((exp, index) => (
          <ScrollReveal
            key={`${exp.company}-${exp.role}`}
            delayMs={index * 70}
            className="h-full"
          >
            <ExperienceCardItem experience={exp} />
          </ScrollReveal>
        ))}
        {certifications.map((cert, index) => (
          <ScrollReveal
            key={cert.code}
            delayMs={(experiences.length + index) * 70}
            className="h-full"
          >
            <CertificationCardItem certification={cert} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};
