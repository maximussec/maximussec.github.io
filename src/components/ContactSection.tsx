import React from "react";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import type { Profile } from "../data/portfolio.schema";
import { SectionHeader } from "./SectionHeader";
import { ScrollReveal } from "./ScrollReveal";
import { SpotlightCard } from "./SpotlightCard";
import { Magnetic } from "./Magnetic";

const ContactMethod = ({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-4 transition-all"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-200 bg-white text-black shadow-xs transition-colors group-hover:border-black group-hover:bg-black group-hover:text-white">
        {icon}
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
          {label}
        </p>
        <p className="text-base font-semibold text-black transition-colors group-hover:text-blue-600 sm:text-lg">
          {value}
        </p>
      </div>
    </a>
  );
};

export const ContactSection = ({ profile }: { profile: Profile }) => {
  return (
    <section
      id="contact"
      className="flex min-h-screen flex-col justify-center space-y-12 py-20"
    >
      <ScrollReveal>
        <SectionHeader
          badge="Vamos Conversar"
          title="Contato & Conexão"
          subtitle="Aberto a novos projetos, contratações e parcerias em desenvolvimento de software e IA generativa."
        />
      </ScrollReveal>

      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
        <ScrollReveal delayMs={70}>
          <div className="space-y-6">
            <h3 className="text-4xl font-bold tracking-tight text-black sm:text-5xl">
              Tem um desafio em Software, Dados ou GenAI? Vamos conversar.
            </h3>
            <p className="max-w-md text-base leading-relaxed text-gray-600 sm:text-lg">
              Disponível para novos desafios profissionais, desenvolvimento de
              produtos e consultoria técnica.
            </p>

            <div className="space-y-4 pt-2">
              <ContactMethod
                icon={<Mail className="h-5 w-5" />}
                label="Email"
                value={profile.email}
                href={`mailto:${profile.email}`}
              />
              <ContactMethod
                icon={<Phone className="h-5 w-5" />}
                label="WhatsApp / Telefone"
                value={profile.phone}
                href="https://wa.me/5582999903526"
              />
              <ContactMethod
                icon={<MapPin className="h-5 w-5" />}
                label="Localização"
                value={`${profile.location}, Brasil`}
                href="https://maps.google.com/?q=Arapiraca,AL"
              />
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={140}>
          <SpotlightCard className="rounded-[1.6rem] border border-gray-200 bg-white/95 p-8 shadow-xs hover:border-black hover:shadow-[0_14px_34px_rgba(0,0,0,0.07)]">
            <div className="space-y-3">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-gray-400">
                Disponibilidade
              </span>
              <h4 className="text-2xl font-bold tracking-tight text-black">
                Mensagem Direta
              </h4>
              <p className="text-sm leading-relaxed text-gray-600">
                Precisa de uma solução rápida, gostaria de discutir uma
                oportunidade ou agendar uma conversa técnica? Escolha o canal de
                sua preferência.
              </p>
            </div>

            <div className="mt-6 space-y-3 pt-4">
              <Magnetic strength={0.12} className="w-full">
                <a
                  href={`mailto:${profile.email}`}
                  className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-xl bg-black px-6 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:bg-zinc-800 hover:shadow-md"
                >
                  <span>Enviar Mensagem por Email</span>
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                </a>
              </Magnetic>
              <Magnetic strength={0.12} className="w-full">
                <a
                  href="https://wa.me/5582999903526"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3.5 text-base font-semibold text-black transition-all duration-300 hover:border-black hover:bg-gray-50"
                >
                  <span>Conversar pelo WhatsApp</span>
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                </a>
              </Magnetic>
            </div>
          </SpotlightCard>
        </ScrollReveal>
      </div>

      <footer className="flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-10 text-xs text-gray-500 sm:flex-row">
        <p>© 2026 Alexandre Maximus • Arapiraca, AL</p>
        <div className="flex items-center gap-6">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-gray-600 transition-colors hover:text-black"
          >
            GitHub
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-gray-600 transition-colors hover:text-black"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="font-medium text-gray-600 transition-colors hover:text-black"
          >
            Email
          </a>
        </div>
      </footer>
    </section>
  );
};
