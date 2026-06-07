import { asc } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { areas } from "@/lib/db/schema";
import { deleteAreaAction, toggleAreaPublishAction } from "./actions";

export const metadata: Metadata = { title: "Zones — Admin" };

export default async function AdminZonesPage() {
  await verifySession();

  const rows = await db
    .select({
      id: areas.id,
      name: areas.name,
      slug: areas.slug,
      canton: areas.canton,
      isPublished: areas.isPublished,
    })
    .from(areas)
    .orderBy(asc(areas.name));

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-foreground">
            Zones
          </h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {rows.length} zone{rows.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Link
          href="/admin/zones/new"
          className="rounded-[--radius] bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          + Nouvelle
        </Link>
      </div>

      <div className="overflow-hidden rounded-[--radius] border border-border bg-background">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                {["Nom", "Canton", "Slug", "Statut", ""].map((h, i) => (
                  <th
                    key={h || i}
                    className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground ${h === "Canton" ? "hidden sm:table-cell" : ""}`}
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
                    Aucune zone.{" "}
                    <Link
                      href="/admin/zones/new"
                      className="text-primary underline-offset-2 hover:underline"
                    >
                      Créer la première
                    </Link>
                    .
                  </td>
                </tr>
              ) : (
                rows.map((zone) => (
                  <tr
                    key={zone.id}
                    className="transition-colors hover:bg-muted/30"
                  >
                    <td className="px-4 py-3 font-medium text-foreground">
                      {zone.name}
                    </td>
                    <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">
                      {zone.canton ?? "—"}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {zone.slug}
                    </td>
                    <td className="px-4 py-3">
                      <form action={toggleAreaPublishAction}>
                        <input type="hidden" name="id" value={zone.id} />
                        <input
                          type="hidden"
                          name="current"
                          value={zone.isPublished}
                        />
                        <button
                          type="submit"
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors hover:opacity-70 ${
                            zone.isPublished
                              ? "bg-green-100 text-green-700"
                              : "bg-zinc-100 text-zinc-500"
                          }`}
                        >
                          {zone.isPublished ? "Publié" : "Brouillon"}
                        </button>
                      </form>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/zones/${zone.slug}`}
                          target="_blank"
                          rel="noopener"
                          className="rounded-[--radius] px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                          title="Voir sur le site"
                        >
                          ↗
                        </Link>
                        <Link
                          href={`/admin/zones/${zone.id}`}
                          className="rounded-[--radius] px-2 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                        >
                          Modifier
                        </Link>
                        <form action={deleteAreaAction}>
                          <input type="hidden" name="id" value={zone.id} />
                          <button
                            type="submit"
                            className="rounded-[--radius] px-2 py-1 text-xs font-medium text-destructive transition-colors hover:bg-destructive/10"
                            onClick={(e) => {
                              if (!confirm(`Supprimer « ${zone.name} » ?`))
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
