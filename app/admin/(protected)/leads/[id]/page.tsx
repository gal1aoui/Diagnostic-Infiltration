import { asc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { leadEvents, leads } from "@/lib/db/schema";
import { updateLeadStatusAction } from "./actions";

const STATUS_LABELS: Record<string, string> = {
  new: "Nouveau",
  contacted: "Contacté",
  in_progress: "En cours",
  closed: "Traité",
  spam: "Spam",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return { title: `Lead #${id} — Admin` };
}

export default async function LeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await verifySession();
  const { id } = await params;
  const leadId = Number(id);
  if (!Number.isInteger(leadId) || leadId <= 0) notFound();

  const [lead, events] = await Promise.all([
    db
      .select()
      .from(leads)
      .where(eq(leads.id, leadId))
      .limit(1)
      .then((r) => r[0]),
    db
      .select()
      .from(leadEvents)
      .where(eq(leadEvents.leadId, leadId))
      .orderBy(asc(leadEvents.createdAt)),
  ]);

  if (!lead) notFound();

  const INFO_ROWS: [string, string][] = [
    ["Nom complet", lead.fullName],
    ["Email", lead.email],
    ["Téléphone", lead.phone],
    ["Service demandé", lead.serviceSlug ?? "—"],
    ["Zone", lead.areaSlug ?? "—"],
    ["Contact préféré", lead.preferredContactMethod],
    ["Page source", lead.sourcePage ?? "—"],
    ["UTM source", lead.utmSource ?? "—"],
    ["UTM medium", lead.utmMedium ?? "—"],
    ["UTM campaign", lead.utmCampaign ?? "—"],
    ["Reçu le", lead.createdAt.toLocaleString("fr-CH")],
  ];

  return (
    <div className="p-6 lg:p-8">
      {/* Breadcrumb */}
      <div className="mb-6 flex items-center gap-2 text-sm">
        <Link
          href="/admin/leads"
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          Leads
        </Link>
        <span className="text-muted-foreground/40">/</span>
        <h1 className="font-semibold text-foreground">{lead.fullName}</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left: info + timeline */}
        <div className="space-y-6 lg:col-span-2">
          {/* Contact info */}
          <section className="rounded-[--radius] border border-border bg-background p-5">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Informations
            </h2>
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {INFO_ROWS.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd className="mt-0.5 break-all text-sm text-foreground">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            {lead.message && (
              <div className="mt-4 border-t border-border/60 pt-4">
                <dt className="text-xs text-muted-foreground">Message</dt>
                <dd className="mt-1 whitespace-pre-wrap text-sm text-foreground">
                  {lead.message}
                </dd>
              </div>
            )}
          </section>

          {/* Timeline */}
          {events.length > 0 && (
            <section className="rounded-[--radius] border border-border bg-background p-5">
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Historique
              </h2>
              <ol className="space-y-3">
                {events.map((event) => (
                  <li key={event.id} className="flex gap-3 text-sm">
                    <time className="w-32 shrink-0 text-xs text-muted-foreground">
                      {event.createdAt.toLocaleString("fr-CH", {
                        dateStyle: "short",
                        timeStyle: "short",
                      })}
                    </time>
                    <div>
                      <span className="font-medium text-foreground capitalize">
                        {event.eventType.replace(/_/g, " ")}
                      </span>
                      {event.notes && (
                        <p className="mt-0.5 text-muted-foreground">
                          {event.notes}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>

        {/* Right: status update */}
        <div>
          <section className="rounded-[--radius] border border-border bg-background p-5">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Statut
            </h2>
            <form action={updateLeadStatusAction} className="space-y-4">
              <input type="hidden" name="leadId" value={lead.id} />

              <fieldset className="space-y-2">
                {Object.entries(STATUS_LABELS).map(([s, label]) => (
                  <label
                    key={s}
                    className="flex cursor-pointer items-center gap-2"
                  >
                    <input
                      type="radio"
                      name="status"
                      value={s}
                      defaultChecked={lead.status === s}
                      className="accent-primary"
                    />
                    <span className="text-sm text-foreground">{label}</span>
                  </label>
                ))}
              </fieldset>

              <div className="space-y-1.5">
                <label
                  htmlFor="notes"
                  className="text-xs text-muted-foreground"
                >
                  Note (optionnel)
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  className="w-full resize-none rounded-[--radius] border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Ajouter une note…"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-[--radius] bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Mettre à jour
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
