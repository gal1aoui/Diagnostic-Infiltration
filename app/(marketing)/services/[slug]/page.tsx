import { ArrowRight, Phone } from "@phosphor-icons/react/dist/ssr";
import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { connection } from "next/server";
import { MarkdownProse } from "@/components/content/markdown-prose";
import { CtaSection } from "@/components/home/cta-section";
import { FaqSection } from "@/components/home/faq-section";
import {
  getServiceBySlug,
  OLD_SERVICE_SLUGS,
  REQUIRED_SERVICES,
} from "@/lib/brief-content";
import { db } from "@/lib/db";
import { services } from "@/lib/db/schema";
import { getSiteSettings } from "@/lib/site-settings";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const canonicalSlug = OLD_SERVICE_SLUGS[slug] ?? slug;
  const service = getServiceBySlug(canonicalSlug);

  if (!service) return { title: "Service introuvable" };

  return {
    title: `${service.title} | Diagnostic Infiltration`,
    description: service.summary,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const redirectTarget = OLD_SERVICE_SLUGS[slug];
  if (redirectTarget) permanentRedirect(`/services/${redirectTarget}`);

  const service = getServiceBySlug(slug);
  if (!service) notFound();

  await connection();
  const [dbService] = await db
    .select({
      title: services.title,
      summary: services.summary,
      bodyMarkdown: services.bodyMarkdown,
      isPublished: services.isPublished,
    })
    .from(services)
    .where(eq(services.slug, slug))
    .limit(1)
    .catch(() => []);

  const settings = await getSiteSettings();
  const bodyMarkdown =
    dbService?.isPublished && dbService.bodyMarkdown
      ? dbService.bodyMarkdown
      : service.body;
  const title = dbService?.isPublished ? dbService.title : service.title;
  const summary =
    dbService?.isPublished && dbService.summary
      ? dbService.summary
      : service.summary;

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
              href="/services"
              className="transition-colors hover:text-foreground"
            >
              Services
            </Link>
            <span className="mx-2 text-muted-foreground/40">/</span>
            <span>{title}</span>
          </div>

          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
            Service indépendant
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">
            {summary}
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
            content={bodyMarkdown}
            className="rounded-[--radius] border border-border bg-background p-6 sm:p-8"
          />

          <aside className="h-fit rounded-[--radius] border border-border bg-secondary/35 p-5">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              À retenir
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-foreground">
              <li>Indépendant des entreprises de travaux.</li>
              <li>Utile avant signature d'un devis.</li>
              <li>Adapté aux propriétaires, PPE et régies.</li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="border-y border-border/70 bg-secondary/35 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Autres services
          </h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {REQUIRED_SERVICES.filter((item) => item.slug !== service.slug).map(
              (item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="rounded-[--radius] border border-border bg-background p-4 text-sm font-medium text-foreground transition-colors hover:border-primary/45 hover:text-primary"
                >
                  {item.title}
                </Link>
              ),
            )}
          </div>
        </div>
      </section>

      <FaqSection />
      <CtaSection />
    </>
  );
}
