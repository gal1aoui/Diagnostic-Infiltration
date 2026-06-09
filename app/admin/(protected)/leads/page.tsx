import { Paperclip } from "@phosphor-icons/react/dist/ssr";
import { desc, eq, inArray, sql } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { leadAttachments, leads } from "@/lib/db/schema";

export const metadata: Metadata = { title: "Leads — Admin" };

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

const PAGE_SIZE = 25;

export default async function LeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; page?: string }>;
}) {
  await verifySession();
  const { status, page: pageStr } = await searchParams;
  const page = Math.max(1, Number(pageStr ?? "1") || 1);
  const offset = (page - 1) * PAGE_SIZE;

  const statusFilter =
    status && status !== "all" ? eq(leads.status, status) : undefined;

  const [rows, [countRow]] = await Promise.all([
    db
      .select()
      .from(leads)
      .where(statusFilter)
      .orderBy(desc(leads.createdAt))
      .limit(PAGE_SIZE)
      .offset(offset),
    db.select({ count: sql<string>`count(*)` }).from(leads).where(statusFilter),
  ]);

  const attachmentRows =
    rows.length > 0
      ? await db
          .select({ leadId: leadAttachments.leadId })
          .from(leadAttachments)
          .where(
            inArray(
              leadAttachments.leadId,
              rows.map((lead) => lead.id),
            ),
          )
      : [];
  const attachmentCounts = attachmentRows.reduce<Record<number, number>>(
    (acc, attachment) => {
      acc[attachment.leadId] = (acc[attachment.leadId] ?? 0) + 1;
      return acc;
    },
    {},
  );

  const total = Number(countRow?.count ?? "0");
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  function buildHref(overrides: Record<string, string>) {
    const params = new URLSearchParams();
    if (status && status !== "all") params.set("status", status);
    if (page > 1) params.set("page", String(page));
    for (const [k, v] of Object.entries(overrides)) {
      if (v) params.set(k, v);
      else params.delete(k);
    }
    const qs = params.toString();
    return `/admin/leads${qs ? `?${qs}` : ""}`;
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Leads entrants
        </h1>
        <p className="mt-0.5 text-sm text-muted-foreground">
          {total} demande{total !== 1 ? "s" : ""} au total
        </p>
      </div>

      {/* Status tabs */}
      <div className="mb-4 flex flex-wrap gap-2">
        {[["all", "Tous"], ...Object.entries(STATUS_LABELS)].map(
          ([s, label]) => {
            const isActive = (status ?? "all") === s;
            return (
              <Link
                key={s}
                href={buildHref({ status: s === "all" ? "" : s, page: "" })}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/70"
                }`}
              >
                {label}
              </Link>
            );
          },
        )}
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-[--radius] border border-border bg-background">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                {["Nom", "Contact", "Service", "Statut", "Date", ""].map(
                  (h, i) => (
                    <th
                      key={h || i}
                      className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground ${
                        h === "Contact"
                          ? "hidden sm:table-cell"
                          : h === "Service"
                            ? "hidden md:table-cell"
                            : h === "Date"
                              ? "hidden lg:table-cell"
                              : ""
                      }`}
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-12 text-center text-sm text-muted-foreground"
                  >
                    Aucun lead
                    {status && status !== "all"
                      ? ` avec le statut « ${STATUS_LABELS[status] ?? status} »`
                      : ""}
                    .
                  </td>
                </tr>
              ) : (
                rows.map((lead) => (
                  <tr
                    key={lead.id}
                    className="transition-colors hover:bg-muted/30"
                  >
                    <td className="px-4 py-3 font-medium text-foreground">
                      <div className="flex items-center gap-2">
                        <span>{lead.fullName}</span>
                        {attachmentCounts[lead.id] ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2 py-0.5 text-[11px] font-medium text-accent">
                            <Paperclip size={11} weight="bold" />
                            {attachmentCounts[lead.id]}
                          </span>
                        ) : null}
                      </div>
                    </td>
                    <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">
                      <div className="text-sm">{lead.email}</div>
                      <div className="text-xs">{lead.phone}</div>
                    </td>
                    <td className="hidden px-4 py-3 text-muted-foreground md:table-cell">
                      <div className="space-y-1">
                        <span className="inline-flex rounded-[--radius] bg-muted px-2 py-0.5 text-xs text-foreground">
                          {lead.serviceSlug ?? "Non précisé"}
                        </span>
                        {lead.areaSlug && (
                          <span className="ml-1 inline-flex rounded-[--radius] bg-secondary px-2 py-0.5 text-xs text-muted-foreground">
                            {lead.areaSlug}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                          STATUS_COLORS[lead.status] ??
                          "bg-zinc-100 text-zinc-700"
                        }`}
                      >
                        {STATUS_LABELS[lead.status] ?? lead.status}
                      </span>
                    </td>
                    <td className="hidden whitespace-nowrap px-4 py-3 text-xs text-muted-foreground lg:table-cell">
                      {lead.createdAt.toLocaleDateString("fr-CH")}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/admin/leads/${lead.id}`}
                        className="rounded-[--radius] px-2 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                      >
                        Voir →
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-border px-4 py-3">
            <p className="text-xs text-muted-foreground">
              Page {page} sur {totalPages}
            </p>
            <div className="flex gap-2">
              {page > 1 && (
                <Link
                  href={buildHref({ page: String(page - 1) })}
                  className="rounded-[--radius] border border-border px-3 py-1 text-xs transition-colors hover:bg-muted"
                >
                  ← Précédent
                </Link>
              )}
              {page < totalPages && (
                <Link
                  href={buildHref({ page: String(page + 1) })}
                  className="rounded-[--radius] border border-border px-3 py-1 text-xs transition-colors hover:bg-muted"
                >
                  Suivant →
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
