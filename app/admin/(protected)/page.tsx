import { desc, eq, sql } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import {
  REQUIRED_AREAS,
  REQUIRED_BLOG_TOPICS,
  REQUIRED_SEO_PAGES,
  REQUIRED_SERVICES,
} from "@/lib/brief-content";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import {
  areas,
  blogPosts,
  leads,
  services,
  testimonials,
} from "@/lib/db/schema";

export const metadata: Metadata = { title: "Tableau de bord — Admin" };

const STATUS_LABELS: Record<string, string> = {
  new: "Nouveau",
  contacted: "Contacté",
  in_progress: "En cours",
  closed: "Traité",
  spam: "Spam",
};

const STATUS_COLORS: Record<string, string> = {
  new: "bg-blue-100 text-blue-700",
  contacted: "bg-amber-100 text-amber-700",
  in_progress: "bg-orange-100 text-orange-700",
  closed: "bg-green-100 text-green-700",
  spam: "bg-zinc-100 text-zinc-500",
};

export default async function DashboardPage() {
  await verifySession();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [
    totalLeads,
    newLeadsToday,
    statusCounts,
    recentLeads,
    publishedServices,
    publishedZones,
    publishedPosts,
    publishedTestimonials,
    serviceCoverage,
    areaCoverage,
  ] = await Promise.all([
    // Total leads
    db
      .select({ count: sql<string>`count(*)` })
      .from(leads)
      .then((r) => Number(r[0]?.count ?? 0)),

    // New leads today
    db
      .select({ count: sql<string>`count(*)` })
      .from(leads)
      .where(sql`${leads.createdAt} >= ${today}`)
      .then((r) => Number(r[0]?.count ?? 0)),

    // Count by status
    db
      .select({
        status: leads.status,
        count: sql<string>`count(*)`,
      })
      .from(leads)
      .groupBy(leads.status),

    // Recent 8 leads
    db
      .select({
        id: leads.id,
        fullName: leads.fullName,
        email: leads.email,
        status: leads.status,
        serviceSlug: leads.serviceSlug,
        createdAt: leads.createdAt,
      })
      .from(leads)
      .orderBy(desc(leads.createdAt))
      .limit(8),

    // Published services count
    db
      .select({ count: sql<string>`count(*)` })
      .from(services)
      .where(eq(services.isPublished, 1))
      .then((r) => Number(r[0]?.count ?? 0)),

    // Published zones count
    db
      .select({ count: sql<string>`count(*)` })
      .from(areas)
      .where(eq(areas.isPublished, 1))
      .then((r) => Number(r[0]?.count ?? 0)),

    // Published blog posts count
    db
      .select({ count: sql<string>`count(*)` })
      .from(blogPosts)
      .where(eq(blogPosts.isPublished, 1))
      .then((r) => Number(r[0]?.count ?? 0)),

    // Published testimonials count
    db
      .select({ count: sql<string>`count(*)` })
      .from(testimonials)
      .where(eq(testimonials.isPublished, 1))
      .then((r) => Number(r[0]?.count ?? 0)),

    db
      .select({ slug: services.slug })
      .from(services)
      .where(eq(services.isPublished, 1)),

    db.select({ slug: areas.slug }).from(areas).where(eq(areas.isPublished, 1)),
  ]);

  const newLeads = Number(
    statusCounts.find((s) => s.status === "new")?.count ?? 0,
  );

  const STAT_CARDS = [
    {
      label: "Total leads",
      value: totalLeads,
      href: "/admin/leads",
      accent: false,
    },
    {
      label: "Nouveaux leads",
      value: newLeads,
      href: "/admin/leads?status=new",
      accent: true,
    },
    {
      label: "Reçus aujourd'hui",
      value: newLeadsToday,
      href: "/admin/leads",
      accent: false,
    },
  ];

  const CONTENT_CARDS = [
    {
      label: "Services publiés",
      value: publishedServices,
      href: "/admin/services",
    },
    { label: "Zones publiées", value: publishedZones, href: "/admin/zones" },
    {
      label: "Articles publiés",
      value: publishedPosts,
      href: "/admin/blog",
    },
    {
      label: "Témoignages publiés",
      value: publishedTestimonials,
      href: "/admin/testimonials",
    },
  ];

  const serviceSlugs = new Set(serviceCoverage.map((service) => service.slug));
  const areaSlugs = new Set(areaCoverage.map((area) => area.slug));
  const missingServices = REQUIRED_SERVICES.filter(
    (service) => !serviceSlugs.has(service.slug),
  );
  const missingAreas = REQUIRED_AREAS.filter(
    (area) => !areaSlugs.has(area.slug),
  );
  const healthItems = [
    {
      label: "Services brief",
      value: `${REQUIRED_SERVICES.length - missingServices.length}/${REQUIRED_SERVICES.length}`,
      tone: missingServices.length ? "text-amber-700" : "text-green-700",
    },
    {
      label: "Zones brief",
      value: `${REQUIRED_AREAS.length - missingAreas.length}/${REQUIRED_AREAS.length}`,
      tone: missingAreas.length ? "text-amber-700" : "text-green-700",
    },
    {
      label: "Pages SEO requises",
      value: REQUIRED_SEO_PAGES.length,
      tone: "text-foreground",
    },
    {
      label: "Sujets blog brief",
      value: REQUIRED_BLOG_TOPICS.length,
      tone: "text-foreground",
    },
  ];

  return (
    <div className="p-6 lg:p-8">
      <h1 className="mb-8 text-xl font-semibold tracking-tight text-foreground">
        Tableau de bord
      </h1>

      {/* Lead KPIs */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {STAT_CARDS.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="group rounded-[--radius] border border-border bg-background p-5 transition-colors hover:border-primary/40 hover:bg-primary/5"
          >
            <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              {card.label}
            </p>
            <p
              className={`mt-2 text-3xl font-bold tabular-nums ${card.accent ? "text-primary" : "text-foreground"}`}
            >
              {card.value}
            </p>
          </Link>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Recent leads */}
        <div className="lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">
              Derniers leads
            </h2>
            <Link
              href="/admin/leads"
              className="text-xs font-medium text-primary hover:underline"
            >
              Voir tous →
            </Link>
          </div>

          <div className="overflow-hidden rounded-[--radius] border border-border bg-background">
            {recentLeads.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-muted-foreground">
                Aucun lead pour l&apos;instant.
              </p>
            ) : (
              <ul className="divide-y divide-border">
                {recentLeads.map((lead) => (
                  <li key={lead.id}>
                    <Link
                      href={`/admin/leads/${lead.id}`}
                      className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/30"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="truncate text-sm font-medium text-foreground">
                          {lead.fullName}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {lead.email}
                          {lead.serviceSlug && (
                            <span className="ml-1.5 text-muted-foreground/60">
                              · {lead.serviceSlug}
                            </span>
                          )}
                        </p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-1">
                        <span
                          className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_COLORS[lead.status] ?? "bg-zinc-100 text-zinc-700"}`}
                        >
                          {STATUS_LABELS[lead.status] ?? lead.status}
                        </span>
                        <time className="text-xs text-muted-foreground">
                          {lead.createdAt.toLocaleDateString("fr-CH")}
                        </time>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Status breakdown */}
          <div>
            <h2 className="mb-3 text-sm font-semibold text-foreground">
              Leads par statut
            </h2>
            <div className="overflow-hidden rounded-[--radius] border border-border bg-background">
              {statusCounts.length === 0 ? (
                <p className="px-4 py-6 text-center text-xs text-muted-foreground">
                  Aucun lead.
                </p>
              ) : (
                <ul className="divide-y divide-border">
                  {Object.entries(STATUS_LABELS).map(([s, label]) => {
                    const count = Number(
                      statusCounts.find((r) => r.status === s)?.count ?? 0,
                    );
                    return (
                      <li key={s}>
                        <Link
                          href={`/admin/leads?status=${s}`}
                          className="flex items-center justify-between px-4 py-2.5 transition-colors hover:bg-muted/30"
                        >
                          <span className="text-sm text-foreground">
                            {label}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-xs font-medium tabular-nums ${STATUS_COLORS[s]}`}
                          >
                            {count}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>

          {/* Content overview */}
          <div>
            <h2 className="mb-3 text-sm font-semibold text-foreground">
              Contenu publié
            </h2>
            <div className="overflow-hidden rounded-[--radius] border border-border bg-background">
              <ul className="divide-y divide-border">
                {CONTENT_CARDS.map((card) => (
                  <li key={card.label}>
                    <Link
                      href={card.href}
                      className="flex items-center justify-between px-4 py-2.5 transition-colors hover:bg-muted/30"
                    >
                      <span className="text-sm text-foreground">
                        {card.label}
                      </span>
                      <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-foreground">
                        {card.value}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold text-foreground">
              Santé du brief
            </h2>
            <div className="overflow-hidden rounded-[--radius] border border-border bg-background">
              <ul className="divide-y divide-border">
                {healthItems.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center justify-between px-4 py-2.5"
                  >
                    <span className="text-sm text-foreground">
                      {item.label}
                    </span>
                    <span
                      className={`rounded-full bg-muted px-2 py-0.5 text-xs font-semibold tabular-nums ${item.tone}`}
                    >
                      {item.value}
                    </span>
                  </li>
                ))}
              </ul>
              {(missingServices.length > 0 || missingAreas.length > 0) && (
                <div className="border-t border-border bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-800">
                  Des contenus requis par le cahier des charges ne sont pas
                  encore publiés dans le CMS.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
