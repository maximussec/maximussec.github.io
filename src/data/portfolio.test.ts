import { describe, it, expect } from "vitest";
import { PortfolioSchema } from "./portfolio.schema";
import { portfolioData } from "./portfolio.data";

describe("portfolioData and PortfolioSchema", () => {
  it("conforms strictly to the Zod PortfolioSchema", () => {
    const parseResult = PortfolioSchema.safeParse(portfolioData);
    expect(parseResult.success).toBe(true);
  });

  it("contains complete and verified profile data", () => {
    expect(portfolioData.profile.greeting).toBe(
      "Olá! Prazer em te ver por aqui."
    );
    expect(portfolioData.profile.name).toBe("Alexandre Maximus");
    expect(portfolioData.profile.email).toBe(
      "alexandre.maximus.dev@outlook.com"
    );
    expect(portfolioData.profile.avatarUrl).toBe("/avatar.jpg");
    expect(portfolioData.profile.location).toBe("Arapiraca, AL");
    expect(portfolioData.profile.linkedinUrl).toContain("linkedin.com");
    expect(portfolioData.profile.githubUrl).toBe(
      "https://github.com/maximussec"
    );
    expect(portfolioData.profile.education.institution).toBe(
      "Instituto Federal de Alagoas (IFAL)"
    );
  });

  it("includes both AWS Certified AI Practitioner and Cloud Practitioner certifications", () => {
    const aiCert = portfolioData.certifications.find(
      (c) => c.code === "AIF-C01"
    );
    expect(aiCert).toBeDefined();
    expect(aiCert?.name).toBe("AWS Certified AI Practitioner");
    expect(aiCert?.tags.length).toBeGreaterThanOrEqual(5);

    const cloudCert = portfolioData.certifications.find(
      (c) => c.code === "CLF-C02"
    );
    expect(cloudCert).toBeDefined();
    expect(cloudCert?.name).toBe("AWS Certified Cloud Practitioner");
    expect(cloudCert?.tags.length).toBeGreaterThanOrEqual(5);
  });

  it("contains at least 3 real engineering and GenAI projects", () => {
    expect(portfolioData.projects.length).toBeGreaterThanOrEqual(3);

    const ids = portfolioData.projects.map((p) => p.id);
    expect(ids).toContain("multi-agent-genai");
    expect(ids).toContain("espaco-4-0-edge-iot");
    expect(ids).toContain("poisson-accident-modeling");
  });

  it("validates that all projects have non-empty highlights, metrics and stack", () => {
    for (const project of portfolioData.projects) {
      expect(project.shortDescription.length).toBeGreaterThan(15);
      expect(project.highlights.length).toBeGreaterThanOrEqual(2);
      expect(project.metrics.length).toBeGreaterThanOrEqual(2);
      expect(project.stack.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("validates technical skill groups and professional experiences", () => {
    expect(portfolioData.skillGroups.length).toBeGreaterThanOrEqual(3);
    for (const group of portfolioData.skillGroups) {
      expect(group.items.length).toBeGreaterThan(0);
    }

    expect(portfolioData.experiences.length).toBeGreaterThanOrEqual(2);
    for (const exp of portfolioData.experiences) {
      expect(exp.tags.length).toBeGreaterThan(0);
      expect(exp.summary.length).toBeGreaterThan(20);
    }
  });
});
