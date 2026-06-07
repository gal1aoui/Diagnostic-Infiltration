import type { Metadata } from 'next'
import { HeroSection } from '@/components/home/hero-section'
import { TrustBar } from '@/components/home/trust-bar'
import { ServicesSection } from '@/components/home/services-section'
import { ProcessSection } from '@/components/home/process-section'
import { TestimonialsSection } from '@/components/home/testimonials-section'
import { FaqSection } from '@/components/home/faq-section'
import { CtaSection } from '@/components/home/cta-section'

export const metadata: Metadata = {
  title: "Expert en diagnostic d'infiltrations — Genève, Lausanne, Vaud",
  description:
    "Détection de fuites invisibles et diagnostic d'infiltrations sans destruction. Caméra thermique, mesure d'humidité. Interventions à Genève, Lausanne, Vaud. 25+ ans d'expérience.",
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <ServicesSection />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
    </>
  )
}
