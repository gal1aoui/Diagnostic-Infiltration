import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaSection } from "@/components/home/cta-section";
import { db } from "@/lib/db";
import { services } from "@/lib/db/schema";

export const metadata: Metadata = {
  title: "Nos services — Diagnostic Infiltration",
  description:
    "Diagnostic d'infiltration, détection de fuites, caméra thermique, mesure d'humidité. Expert certifié en Suisse romande.",
};

export default async function ServicesPage() {
  const rows = await db
    .select({
      id: services.id,
      slug: services.slug,
      title: services.title,
      summary: services.summary,
    })
    .from(services)
    .where(eq(services.isPublished, 1))
    .orderBy(services.sortOrder);

  return (
    <>
      <section className="border-b border-border/60 bg-secondary/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Nos services
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            Diagnostic non-destructif, détection de fuites et expertises
            d&apos;humidité. Nous intervenons dans les 48h en Suisse romande.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {rows.length === 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  slug: "diagnostic-infiltration",
                  title: "Diagnostic d'infiltration",
                  summary:
                    "Localisation précise de l'origine des infiltrations sans démolition.",
                },
                {
                  slug: "detection-fuites",
                  title: "Détection de fuites",
                  summary:
                    "Traceur gaz, corrélation acoustique et caméra pour localiser toute fuite.",
                },
                {
                  slug: "camera-thermique",
                  title: "Caméra thermique",
                  summary:
                    "Thermographie infrarouge pour révéler ponts thermiques et zones humides.",
                },
                {
                  slug: "mesure-humidite",
                  title: "Mesure d'humidité",
                  summary:
                    "Cartographie complète de l'humidité dans les murs, dalles et planchers.",
                },
                {
                  slug: "facade-toiture",
                  title: "Façade & toiture",
                  summary:
                    "Inspection des façades et toitures pour identifier les points de pénétration.",
                },
              ].map((s) => (
                <ServiceCard
                  key={s.slug}
                  slug={s.slug}
                  title={s.title}
                  summary={s.summary}
                />
              ))}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rows.map((s) => (
                <ServiceCard
                  key={s.id}
                  slug={s.slug}
                  title={s.title}
                  summary={s.summary}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaSection />
    </>
  );
}

function ServiceCard({
  slug,
  title,
  summary,
}: {
  slug: string;
  title: string;
  summary: string | null;
}) {
  return (
    <Link
      href={`/services/${slug}`}
      className="group flex flex-col rounded-[--radius] border border-border bg-background p-6 transition-colors hover:border-primary/40 hover:bg-primary/5"
    >
      <div className="mb-3 flex size-9 items-center justify-center rounded-full bg-primary/10">
        <CheckCircle size={18} weight="duotone" className="text-primary" />
      </div>
      <h2 className="mb-2 text-base font-semibold text-foreground">{title}</h2>
      {summary && (
        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
          {summary}
        </p>
      )}
      <span className="mt-4 text-xs font-medium text-primary transition-colors group-hover:underline">
        En savoir plus →
      </span>
    </Link>
  );
}
