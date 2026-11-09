import { z } from "zod";

export const MetricSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
});

export const ProjectCardSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  category: z.enum(["IA Generativa", "Software & IoT", "Dados & Estatística"]),
  shortDescription: z.string().min(1),
  highlights: z.array(z.string().min(1)).min(1),
  metrics: z.array(MetricSchema).min(1),
  stack: z.array(z.string().min(1)).min(1),
});

export const CertificationSchema = z.object({
  code: z.string().min(1),
  name: z.string().min(1),
  issuer: z.string().min(1),
  year: z.string().min(1),
  summary: z.string().min(1),
  tags: z.array(z.string().min(1)).min(1),
});

export const SkillGroupSchema = z.object({
  category: z.string().min(1),
  description: z.string().min(1),
  items: z.array(z.string().min(1)).min(1),
});

export const ExperienceSchema = z.object({
  company: z.string().min(1),
  role: z.string().min(1),
  location: z.string().min(1),
  period: z.string().min(1),
  summary: z.string().min(1),
  tags: z.array(z.string().min(1)).min(1),
});

export const PortfolioSchema = z.object({
  profile: z.object({
    greeting: z.string().min(1),
    name: z.string().min(1),
    role: z.string().min(1),
    bio: z.string().min(1),
    avatarUrl: z.string().min(1),
    location: z.string().min(1),
    email: z.string().email(),
    phone: z.string().min(1),
    linkedinUrl: z.string().url(),
    githubUrl: z.string().url(),
    education: z.object({
      institution: z.string().min(1),
      degree: z.string().min(1),
      period: z.string().min(1),
      focus: z.string().min(1),
    }),
  }),
  certifications: z.array(CertificationSchema).min(1),
  projects: z.array(ProjectCardSchema).min(3),
  skillGroups: z.array(SkillGroupSchema).min(1),
  experiences: z.array(ExperienceSchema).min(1),
});

export type PortfolioData = z.infer<typeof PortfolioSchema>;
export type ProjectCard = z.infer<typeof ProjectCardSchema>;
export type Metric = z.infer<typeof MetricSchema>;
export type Certification = z.infer<typeof CertificationSchema>;
export type SkillGroup = z.infer<typeof SkillGroupSchema>;
export type Experience = z.infer<typeof ExperienceSchema>;
export type Profile = PortfolioData["profile"];
export type Education = PortfolioData["profile"]["education"];
