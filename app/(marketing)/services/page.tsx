import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaSection } from "@/components/home/cta-section";
import { REQUIRED_SERVICES } from "@/lib/brief-content";

export const metadata: Metadata = {
  title: "Services - Diagnostic Infiltration",
  description:
    "Diagnostic infiltration, recherche de fuite, analyse de devis étanchéité et accompagnement avant travaux à Genève, Nyon et Lausanne.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-border/70 bg-secondary/35 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
            Services
          </p>
          <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Comprendre avant de lancer des travaux d'étanchéité.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            Un accompagnement indépendant pour diagnostiquer, comparer les devis
            et décider avec une vision claire du bâtiment.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {REQUIRED_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group flex min-h-[260px] flex-col rounded-[--radius] border border-border bg-background p-6 transition-colors hover:border-primary/45 hover:bg-primary/[0.035]"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-[--radius] bg-primary/8 text-primary">
                      <Icon size={20} weight="duotone" />
                    </span>
                    <ArrowRight
                      size={15}
                      weight="bold"
                      className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                    />
                  </div>
                  <h2 className="text-lg font-semibold tracking-tight text-foreground">
                    {service.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
                    {service.summary}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
