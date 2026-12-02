"use client";

import React, { useRef } from "react";
import {
  MapPin,
  Terminal,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Award,
  FolderGit2,
} from "lucide-react";
import type { Profile } from "../data/portfolio.schema";
import { Magnetic } from "./Magnetic";
import { ScrollReveal } from "./ScrollReveal";

const PillTag = ({ icon, text }: { icon: React.ReactNode; text: string }) => {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-gray-500 shadow-xs">
      {icon}
      <span>{text}</span>
    </div>
  );
};

const SocialIconButton = ({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) => {
  return (
    <Magnetic strength={0.35}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="flex h-10 w-10 items-center justify-center rounded-full text-gray-500 transition-colors duration-300 hover:bg-zinc-100 hover:text-black"
      >
        {icon}
      </a>
    </Magnetic>
  );
};

const FloatingClickableCard = ({
  href,
  icon,
  value,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  value: string;
  label: string;
}) => {
  return (
    <a
      href={href}
      className="group/card flex cursor-pointer flex-col justify-between gap-1 rounded-[1.25rem] border border-gray-200 bg-white/95 px-4 py-3 shadow-[0_12px_24px_rgba(15,15,15,0.08)] backdrop-blur-xs transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-black hover:shadow-lg"
    >
      <div className="flex items-center justify-between gap-2 text-black">
        <div className="flex items-center gap-2">
          {icon}
          <span className="text-xl font-bold tracking-tight text-black sm:text-2xl">
            {value}
          </span>
        </div>
        <ArrowUpRight className="h-3.5 w-3.5 text-gray-400 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5 group-hover/card:text-black" />
      </div>
      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-gray-400 transition-colors duration-300 group-hover/card:text-black">
        {label}
      </p>
    </a>
  );
};

const HeroPhoto = ({
  avatarUrl,
  name,
}: {
  avatarUrl: string;
  name: string;
}) => {
  const frameRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el || event.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    const rotY = nx * 7;
    const rotX = -ny * 7;
    el.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
  };

  const handlePointerLeave = () => {
    const el = frameRef.current;
    if (!el) return;
    el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <ScrollReveal delayMs={120} className="flex justify-center lg:justify-end">
      <div className="group relative w-76 md:w-92 xl:w-98">
        {/* Foto central com micro-tilt 3D suave */}
        <div
          ref={frameRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="h-84 w-full overflow-hidden rounded-3xl border border-gray-200 bg-gradient-to-br from-gray-100 to-gray-200 shadow-[0_18px_50px_rgba(15,15,15,0.08)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform md:h-108 xl:h-116"
        >
          <img
            src={avatarUrl}
            alt={name}
            className="h-full w-full object-cover transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        </div>

        {/* Cards alinhados lado a lado na base da foto */}
        <div className="relative z-10 -mt-7 grid grid-cols-2 gap-3 px-2 sm:px-3">
          <FloatingClickableCard
            href="#experience"
            icon={
              <Award className="h-4 w-4 shrink-0 text-black sm:h-5 sm:w-5" />
            }
            value="2×"
            label="AWS CERTIFIED"
          />
          <FloatingClickableCard
            href="#projects"
            icon={
              <FolderGit2 className="h-4 w-4 shrink-0 text-black sm:h-5 sm:w-5" />
            }
            value="4+"
            label="PROJETOS REAIS"
          />
        </div>
      </div>
    </ScrollReveal>
  );
};

export const HeaderSection = ({ profile }: { profile: Profile }) => {
  return (
    <section
      id="hero"
      className="flex min-h-screen flex-col justify-center py-16"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-14">
        {/* Lado Esquerdo */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <PillTag
              icon={<MapPin className="h-3 w-3 text-gray-400" />}
              text="Arapiraca-AL, Brasil"
            />
            <PillTag
              icon={<Terminal className="h-3 w-3 text-gray-400" />}
              text="Engenharia de Software & GenAI"
            />
          </div>

          <div className="space-y-3">
            <p className="text-[14px] font-bold uppercase tracking-widest text-gray-600 sm:text-[15px]">
              {profile.role}
            </p>
            <h1 className="text-5xl font-bold tracking-tighter leading-[0.88] text-black sm:text-7xl md:text-8xl xl:text-[6rem]">
              Alexandre
              <br />
              Maximus
            </h1>
          </div>

          <p className="max-w-xl text-xl leading-relaxed text-gray-500 sm:text-2xl">
            Desenvolvendo{" "}
            <strong className="font-semibold text-black">
              sistemas escaláveis
            </strong>
            ,{" "}
            <strong className="font-semibold text-black">
              soluções de IA Generativa
            </strong>{" "}
            e{" "}
            <strong className="font-semibold text-black">
              modelagem de dados
            </strong>
            . Transformando problemas complexos em soluções reais.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Magnetic strength={0.2}>
              <a
                href="#projects"
                className="group/btn inline-flex items-center gap-2 rounded-xl bg-black px-6 py-3 text-lg font-medium text-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_16px_30px_rgba(15,15,15,0.2)]"
              >
                <span>Ver Projetos</span>
                <ArrowUpRight className="h-5 w-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a
                href="#contact"
                className="group/btn inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-lg font-bold text-black transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-black hover:bg-gray-50 hover:shadow-[0_16px_30px_rgba(15,15,15,0.08)]"
              >
                <span>Contato</span>
                <ArrowUpRight className="h-5 w-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
              </a>
            </Magnetic>
          </div>

          <div className="flex items-center gap-6 pt-4">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-600">
              CONECTE-SE
            </span>
            <div className="flex items-center gap-4">
              <SocialIconButton
                href={profile.githubUrl}
                label="GitHub"
                icon={<Github size={24} />}
              />
              <SocialIconButton
                href={profile.linkedinUrl}
                label="LinkedIn"
                icon={<Linkedin size={24} />}
              />
              <SocialIconButton
                href={`mailto:${profile.email}`}
                label="Email"
                icon={<Mail size={24} />}
              />
            </div>
          </div>
        </div>

        {/* Lado Direito (Foto + Cards Alinhados Lado a Lado) */}
        <HeroPhoto avatarUrl={profile.avatarUrl} name={profile.name} />
      </div>
    </section>
  );
};
