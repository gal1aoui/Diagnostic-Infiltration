import { eq } from 'drizzle-orm'
import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Clock, MapPin, Phone, WhatsappLogo } from '@phosphor-icons/react/dist/ssr'
import { db } from '@/lib/db'
import { areas, services } from '@/lib/db/schema'
import { ContactForm } from '@/components/forms/contact-form'

export const metadata: Metadata = {
  title: "Contact — Diagnostic Infiltration Genève Lausanne Vaud",
  description:
    "Demandez un diagnostic d'infiltration gratuit. Réponse sous 24h. Expert à Genève, Lausanne, Vaud.",
}

const PHONE = '+41 22 000 00 00'
const WHATSAPP = '+41220000000'
const EMAIL = 'contact@diagnostic-infiltration.ch'

const STATIC_SERVICES = [
  { value: 'diagnostic-infiltration', label: "Diagnostic d'infiltration" },
  { value: 'detection-fuites', label: 'Détection de fuites' },
  { value: 'camera-thermique', label: 'Caméra thermique' },
  { value: 'mesure-humidite', label: "Mesure d'humidité" },
  { value: 'facade-toiture', label: 'Façade & toiture' },
]

const STATIC_AREAS = [
  { value: 'geneve', label: 'Genève' },
  { value: 'lausanne', label: 'Lausanne' },
  { value: 'vaud', label: 'Vaud' },
  { value: 'nyon', label: 'Nyon' },
  { value: 'morges', label: 'Morges' },
]

export default async function ContactPage() {
  const [dbServices, dbAreas] = await Promise.all([
    db
      .select({ slug: services.slug, title: services.title })
      .from(services)
      .where(eq(services.isPublished, 1))
      .orderBy(services.sortOrder),
    db
      .select({ slug: areas.slug, name: areas.name })
      .from(areas)
      .where(eq(areas.isPublished, 1))
      .orderBy(areas.name),
  ])

  const serviceOptions =
    dbServices.length > 0
      ? dbServices.map((s) => ({ value: s.slug, label: s.title }))
      : STATIC_SERVICES

  const areaOptions =
    dbAreas.length > 0
      ? dbAreas.map((a) => ({ value: a.slug, label: a.name }))
      : STATIC_AREAS

  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Demandez votre diagnostic
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-base text-muted-foreground">
            Décrivez votre problème. Nous vous répondons dans les 24h et
            intervenons sous 48h.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-3">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="rounded-[--radius] border border-border bg-background p-6 sm:p-8">
              <Suspense>
                <ContactForm services={serviceOptions} areas={areaOptions} />
              </Suspense>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Contact info */}
            <div className="rounded-[--radius] border border-border bg-background p-5">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                Contact direct
              </h2>
              <div className="space-y-3">
                <a
                  href={`tel:${PHONE.replace(/\s/g, '')}`}
                  className="flex items-center gap-3 text-sm text-foreground hover:text-primary transition-colors"
                >
                  <Phone size={15} weight="bold" className="shrink-0 text-accent" />
                  {PHONE}
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-foreground hover:text-[#128C7E] transition-colors"
                >
                  <WhatsappLogo size={15} weight="fill" className="shrink-0 text-[#25D366]" />
                  WhatsApp
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-3 text-sm text-foreground hover:text-primary transition-colors"
                >
                  <span className="shrink-0 text-xs font-bold text-accent">@</span>
                  {EMAIL}
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="rounded-[--radius] border border-border bg-background p-5">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                Disponibilité
              </h2>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Clock size={13} className="shrink-0 text-accent" />
                  <span className="text-foreground">Lu – Ve : 7h30 – 18h</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={13} className="shrink-0 text-accent" />
                  <span className="text-foreground">Sa : 8h – 13h</span>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  Urgences traitées en dehors de ces horaires.
                </p>
              </div>
            </div>

            {/* Zone */}
            <div className="rounded-[--radius] border border-border bg-background p-5">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                Zones d&apos;intervention
              </h2>
              <div className="flex items-start gap-2">
                <MapPin size={13} className="mt-0.5 shrink-0 text-accent" />
                <p className="text-sm text-foreground">
                  Genève, Lausanne, Vaud, Nyon, Morges et communes environnantes.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
