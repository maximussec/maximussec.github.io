import type { Metadata } from "next";
import React from "react";
import { GeometricBackground } from "../components/GeometricBackground";
import { SmoothScroll } from "../components/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alexandre Maximus | Engenharia de Software, Dados & IA Generativa",
  description:
    "Portfólio de Alexandre Maximus — Desenvolvendo sistemas escaláveis, soluções de IA Generativa e modelagem de dados.",
  keywords: [
    "Alexandre Maximus",
    "Engenharia de Software",
    "IA Generativa",
    "Amazon Bedrock",
    "AWS Certified AI Practitioner",
    "AWS Certified Cloud Practitioner",
    "TypeScript",
    "Python",
    "Next.js",
  ],
  authors: [{ name: "Alexandre Maximus" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-white text-black antialiased selection:bg-black selection:text-white">
        <SmoothScroll />
        <GeometricBackground />
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-10 sm:px-12 md:px-20 space-y-28">
          {children}
        </div>
      </body>
    </html>
  );
}
