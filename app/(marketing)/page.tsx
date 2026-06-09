import type { Metadata } from "next";
import { CtaSection } from "@/components/home/cta-section";
import { DecisionSection } from "@/components/home/decision-section";
import { FaqSection } from "@/components/home/faq-section";
import { HeroSection } from "@/components/home/hero-section";
import { ProblemsSection } from "@/components/home/problems-section";
import { ProcessSection } from "@/components/home/process-section";
import { ServicesSection } from "@/components/home/services-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { TrustBar } from "@/components/home/trust-bar";

export const metadata: Metadata = {
  title: "Expert en diagnostic d'infiltration - Genève, Nyon, Lausanne",
  description:
    "Avis indépendant avant travaux d'étanchéité. Diagnostic infiltration, recherche de fuite et analyse de devis à Genève, Nyon, Morges et Lausanne.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <DecisionSection />
      <ProblemsSection />
      <ServicesSection />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
