import { ArrowRight, MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { MarkdownProse } from "@/components/content/markdown-prose";
import { CtaSection } from "@/components/home/cta-section";
import { FaqSection } from "@/components/home/faq-section";
import { getAreaBySlug, REQUIRED_AREAS } from "@/lib/brief-content";
import { db } from "@/lib/db";
import { areas } from "@/lib/db/schema";
import { getSiteSettings } from "@/lib/site-settings";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getAreaBySlug(slug);

  if (!area) return { title: "Zone introuvable" };

  return {
    title: `Expert infiltration ${area.name} | Diagnostic Infiltration`,
    description: `Avis indépendant avant travaux d'étanchéité à ${area.name}. Diagnostic infiltration, recherche de fuite et analyse de devis.`,
  };
}

export default async function ZonePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "vaud") redirect("/zones");

  const area = getAreaBySlug(slug);
  if (!area) notFound();

  await connection();
  const [dbArea] = await db
    .select({
      summary: areas.summary,
      bodyMarkdown: areas.bodyMarkdown,
      isPublished: areas.isPublished,
    })
    .from(areas)
    .where(eq(areas.slug, slug))
    .limit(1)
    .catch(() => []);

  const settings = await getSiteSettings();
  const body =
    dbArea?.isPublished && dbArea.bodyMarkdown
      ? dbArea.bodyMarkdown
      : `## Diagnostic infiltration à ${area.name}\n\n${area.summary}\n\n## Pourquoi demander un avis indépendant ?\n\nAvant de lancer des travaux d'étanchéité, le diagnostic aide à comprendre l'origine probable du problème, à comparer les devis et à décider avec une lecture objective.\n\n## Situations fréquentes\n\n- Terrasse ou balcon qui fuit\n- Mur humide ou humidité persistante\n- Sous-sol ou cave infiltrée\n- Toiture ou façade suspectée\n- Devis très différents pour un même problème`;

  return (
    <>
      <section className="border-b border-border/70 bg-secondary/35 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-4 text-sm text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-foreground">
              Accueil
            </Link>
            <span className="mx-2 text-muted-foreground/40">/</span>
            <Link
              href="/zones"
              className="transition-colors hover:text-foreground"
            >
              Zones
            </Link>
            <span className="mx-2 text-muted-foreground/40">/</span>
            <span>{area.name}</span>
          </div>

          <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent">
            <MapPin size={15} weight="duotone" />
            Canton {area.canton}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Expert en diagnostic d'infiltration à {area.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">
            {dbArea?.isPublished && dbArea.summary
              ? dbArea.summary
              : area.summary}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-[--radius] bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Demander une analyse
              <ArrowRight size={15} weight="bold" />
            </Link>
            <a
              href={settings.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-[--radius] border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              <Phone size={14} weight="bold" />
              {settings.phone}
            </a>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-8">
          <MarkdownProse
            content={body}
            className="rounded-[--radius] border border-border bg-background p-6 sm:p-8"
          />
          <aside className="h-fit rounded-[--radius] border border-border bg-secondary/35 p-5">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Zone initiale
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-foreground">
              {REQUIRED_AREAS.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/zones/${item.slug}`}
                    className={
                      item.slug === area.slug
                        ? "font-semibold text-primary"
                        : "text-muted-foreground transition-colors hover:text-primary"
                    }
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <FaqSection />
      <CtaSection />
    </>
  );
}
