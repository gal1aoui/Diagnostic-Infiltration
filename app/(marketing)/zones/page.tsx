import { ArrowRight, MapPin } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaSection } from "@/components/home/cta-section";
import { REQUIRED_AREAS } from "@/lib/brief-content";

export const metadata: Metadata = {
  title: "Zones d'intervention | Diagnostic Infiltration",
  description:
    "Diagnostic infiltration et analyse de devis à Genève, Nyon, Gland, Rolle, Morges et Lausanne.",
};

export default function ZonesPage() {
  return (
    <>
      <section className="border-b border-border/70 bg-secondary/35 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
            Zones d'intervention
          </p>
          <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Une couverture volontairement ciblée sur Genève et Vaud.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            La stratégie initiale se concentre sur les communes où le service
            peut rester réactif, précis et haut de gamme.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {REQUIRED_AREAS.map((area) => (
              <Link
                key={area.slug}
                href={`/zones/${area.slug}`}
                className="group rounded-[--radius] border border-border bg-background p-6 transition-colors hover:border-primary/45 hover:bg-primary/[0.035]"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-[--radius] bg-accent/10 text-accent">
                    <MapPin size={20} weight="duotone" />
                  </span>
                  <ArrowRight
                    size={15}
                    weight="bold"
                    className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                  />
                </div>
                <h2 className="text-lg font-semibold tracking-tight text-foreground">
                  {area.name}
                </h2>
                <p className="mt-1 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                  Canton {area.canton}
                </p>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {area.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
