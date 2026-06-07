import { asc } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { services } from "@/lib/db/schema";
import { deleteServiceAction, togglePublishAction } from "./actions";

export const metadata: Metadata = { title: "Services — Admin" };

export default async function AdminServicesPage() {
  await verifySession();

  const rows = await db
    .select({
      id: services.id,
      title: services.title,
      slug: services.slug,
      isPublished: services.isPublished,
      sortOrder: services.sortOrder,
      createdAt: services.createdAt,
    })
    .from(services)
    .orderBy(asc(services.sortOrder), asc(services.id));

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-foreground">
            Services
          </h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {rows.length} service{rows.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Link
          href="/admin/services/new"
          className="rounded-[--radius] bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          + Nouveau
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-[--radius] border border-border bg-background">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                {["Titre", "Slug", "Ordre", "Statut", ""].map((h, i) => (
                  <th
                    key={h || i}
                    className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground ${h === "Ordre" ? "hidden sm:table-cell" : ""}`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-12 text-center text-sm text-muted-foreground"
                  >
                    Aucun service.{" "}
                    <Link
                      href="/admin/services/new"
                      className="text-primary underline-offset-2 hover:underline"
                    >
                      Créer le premier
                    </Link>
                    .
                  </td>
                </tr>
              ) : (
                rows.map((svc) => (
                  <tr
                    key={svc.id}
                    className="transition-colors hover:bg-muted/30"
                  >
                    <td className="px-4 py-3 font-medium text-foreground">
                      {svc.title}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {svc.slug}
                    </td>
                    <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">
                      {svc.sortOrder}
                    </td>
                    <td className="px-4 py-3">
                      <form action={togglePublishAction}>
                        <input type="hidden" name="id" value={svc.id} />
                        <input
                          type="hidden"
                          name="current"
                          value={svc.isPublished}
                        />
                        <button
                          type="submit"
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors hover:opacity-70 ${
                            svc.isPublished
                              ? "bg-green-100 text-green-700"
                              : "bg-zinc-100 text-zinc-500"
                          }`}
                        >
                          {svc.isPublished ? "Publié" : "Brouillon"}
                        </button>
                      </form>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/services/${svc.slug}`}
                          target="_blank"
                          rel="noopener"
                          className="rounded-[--radius] px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                          title="Voir sur le site"
                        >
                          ↗
                        </Link>
                        <Link
                          href={`/admin/services/${svc.id}`}
                          className="rounded-[--radius] px-2 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                        >
                          Modifier
                        </Link>
                        <form action={deleteServiceAction}>
                          <input type="hidden" name="id" value={svc.id} />
                          <button
                            type="submit"
                            className="rounded-[--radius] px-2 py-1 text-xs font-medium text-destructive transition-colors hover:bg-destructive/10"
                            onClick={(e) => {
                              if (!confirm(`Supprimer « ${svc.title} » ?`))
                                e.preventDefault();
                            }}
                          >
                            Supprimer
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
