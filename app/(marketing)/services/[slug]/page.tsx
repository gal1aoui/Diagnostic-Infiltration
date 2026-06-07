import { notFound } from 'next/navigation'
import Link from 'next/link'
import { eq } from 'drizzle-orm'
import type { Metadata } from 'next'
import {
  CheckCircle,
  Phone,
} from '@phosphor-icons/react/dist/ssr'
import { db } from '@/lib/db'
import { services } from '@/lib/db/schema'
import { CtaSection } from '@/components/home/cta-section'
import { FaqSection } from '@/components/home/faq-section'

const PHONE = '+41 22 000 00 00'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const [service] = await db
    .select({ title: services.title, seoTitle: services.seoTitle, seoDescription: services.seoDescription })
    .from(services)
    .where(eq(services.slug, slug))
    .limit(1)

  if (!service) return { title: 'Service introuvable' }

  return {
    title: service.seoTitle ?? service.title,
    description: service.seoDescription ?? undefined,
  }
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const [service] = await db
    .select()
    .from(services)
    .where(eq(services.slug, slug))
    .limit(1)

  if (!service || !service.isPublished) notFound()

  return (
    <>
      {/* Hero */}
      <section className="border-b border-border/60 bg-secondary/30 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-3 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">Accueil</Link>
            <span className="mx-2 text-muted-foreground/40">/</span>
            <Link href="/services" className="hover:text-foreground transition-colors">Services</Link>
            <span className="mx-2 text-muted-foreground/40">/</span>
            <span>{service.title}</span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {service.title}
          </h1>

          {service.summary && (
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {service.summary}
            </p>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-[--radius] bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Demander ce service
            </Link>
            <a
              href={`tel:${PHONE.replace(/\s/g, '')}`}
              className="inline-flex items-center justify-center gap-2 rounded-[--radius] border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <Phone size={14} weight="bold" />
              {PHONE}
            </a>
          </div>
        </div>
      </section>

      {/* Body content */}
      {service.bodyMarkdown ? (
        <section className="py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="prose prose-sm max-w-none text-foreground">
              {/* Markdown rendered as plain text until an MD renderer is added */}
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-foreground">
                {service.bodyMarkdown}
              </pre>
            </div>
          </div>
        </section>
      ) : (
        <section className="py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2">
              {[
                'Localisation précise sans démolition',
                'Rapport technique illustré remis après intervention',
                'Caméra thermique & humidimètre de pointe',
                'Expert certifié, 25+ ans d\'expérience',
                'Intervention sous 24-48h',
                'Rapport utilisable auprès des assurances',
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle size={16} weight="fill" className="mt-0.5 shrink-0 text-accent" />
                  <span className="text-sm text-foreground">{point}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <FaqSection />
      <CtaSection />
    </>
  )
}
