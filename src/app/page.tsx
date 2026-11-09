import React from "react";
import { portfolioData } from "../data/portfolio.data";
import { TopNavbar } from "../components/TopNavbar";
import { HeaderSection } from "../components/HeaderSection";
import { ProjectsSection } from "../components/CaseStudyCard";
import { CertificationBanner } from "../components/CertificationBanner";
import { SkillsAndExperience } from "../components/SkillsAndExperience";
import { EducationAndLanguages } from "../components/EducationAndLanguages";
import { ContactSection } from "../components/ContactSection";

export default function Home() {
  return (
    <>
      <TopNavbar />
      <main className="space-y-16">
        <HeaderSection profile={portfolioData.profile} />

        <ProjectsSection projects={portfolioData.projects} />

        <CertificationBanner
          certification={portfolioData.certifications[0]}
          experiences={portfolioData.experiences}
        />

        <SkillsAndExperience />

        <EducationAndLanguages education={portfolioData.profile.education} />

        <ContactSection profile={portfolioData.profile} />
      </main>
    </>
  );
}
