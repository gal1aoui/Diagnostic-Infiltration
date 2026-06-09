import { ArrowRight, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaSection } from "@/components/home/cta-section";
import { getSeoPageBySlug, REQUIRED_SERVICES } from "@/lib/brief-content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getSeoPageBySlug(slug);

  if (!page) return { title: "Page introuvable" };

  return {
    title: `${page.title} | Diagnostic Infiltration`,
    description:
      "Avis indépendant avant travaux d'étanchéité. Diagnostic infiltration, recherche de fuite et analyse de devis.",
  };
}

export default async function SeoLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getSeoPageBySlug(slug);

  if (!page) notFound();

  return (
    <>
      <section className="border-b border-border/70 bg-secondary/35 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
            {page.category}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {page.h1}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">
            {page.intro}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-[--radius] bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Demander une analyse
              <ArrowRight size={15} weight="bold" />
            </Link>
            <Link
              href="/services/analyse-devis-etancheite"
              className="inline-flex items-center justify-center rounded-[--radius] border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              Analyser un devis
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-8">
          <div className="rounded-[--radius] border border-border bg-background p-6 sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Pourquoi demander un avis indépendant ?
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              {page.focus}
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                "Comprendre la cause probable",
                "Comparer les solutions proposées",
                "Décider avant un budget important",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-[--radius] border border-border bg-secondary/35 p-4"
                >
                  <CheckCircle
                    size={16}
                    weight="fill"
                    className="mb-3 text-accent"
                  />
                  <p className="text-sm font-medium text-foreground">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="h-fit rounded-[--radius] border border-border bg-secondary/35 p-5">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Services associés
            </h2>
            <ul className="mt-4 space-y-3">
              {REQUIRED_SERVICES.slice(0, 4).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm font-medium text-foreground transition-colors hover:text-primary"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
