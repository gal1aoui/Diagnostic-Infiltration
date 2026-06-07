import { MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaSection } from "@/components/home/cta-section";
import { FaqSection } from "@/components/home/faq-section";
import { db } from "@/lib/db";
import { areas } from "@/lib/db/schema";

const PHONE = "+41 22 000 00 00";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [area] = await db
    .select({
      name: areas.name,
      seoTitle: areas.seoTitle,
      seoDescription: areas.seoDescription,
    })
    .from(areas)
    .where(eq(areas.slug, slug))
    .limit(1);

  if (!area) return { title: "Zone introuvable" };

  return {
    title:
      area.seoTitle ?? `Diagnostic infiltration ${area.name} — Expert certifié`,
    description: area.seoDescription ?? undefined,
  };
}

export default async function ZonePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [area] = await db
    .select()
    .from(areas)
    .where(eq(areas.slug, slug))
    .limit(1);

  if (!area || !area.isPublished) notFound();

  return (
    <>
      {/* Hero */}
      <section className="border-b border-border/60 bg-secondary/30 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-3 text-sm text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-foreground">
              Accueil
            </Link>
            <span className="mx-2 text-muted-foreground/40">/</span>
            <span>Zones</span>
            <span className="mx-2 text-muted-foreground/40">/</span>
            <span>{area.name}</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={20} weight="duotone" className="text-accent" />
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Diagnostic infiltration {area.name}
            </h1>
          </div>

          {area.canton && (
            <p className="mt-1 text-sm text-muted-foreground">
              Canton de {area.canton}
            </p>
          )}

          {area.summary && (
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {area.summary}
            </p>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-[--radius] bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Demander un diagnostic
            </Link>
            <a
              href={`tel:${PHONE.replace(/\s/g, "")}`}
              className="inline-flex items-center justify-center gap-2 rounded-[--radius] border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <Phone size={14} weight="bold" />
              {PHONE}
            </a>
          </div>
        </div>
      </section>

      {/* Body */}
      {area.bodyMarkdown && (
        <section className="py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-foreground">
              {area.bodyMarkdown}
            </pre>
          </div>
        </section>
      )}

      <FaqSection />
      <CtaSection />
    </>
  );
}
