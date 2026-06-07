import { asc } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { testimonials } from "@/lib/db/schema";
import {
  deleteTestimonialAction,
  toggleTestimonialPublishAction,
} from "./actions";

export const metadata: Metadata = { title: "Témoignages — Admin" };

export default async function AdminTestimonialsPage() {
  await verifySession();

  const rows = await db
    .select({
      id: testimonials.id,
      clientName: testimonials.clientName,
      locality: testimonials.locality,
      rating: testimonials.rating,
      quote: testimonials.quote,
      isPublished: testimonials.isPublished,
      sortOrder: testimonials.sortOrder,
    })
    .from(testimonials)
    .orderBy(asc(testimonials.sortOrder), asc(testimonials.id));

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-foreground">
            Témoignages
          </h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {rows.length} témoignage{rows.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Link
          href="/admin/testimonials/new"
          className="rounded-[--radius] bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          + Nouveau
        </Link>
      </div>

      <div className="overflow-hidden rounded-[--radius] border border-border bg-background">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                {["Client", "Localité", "Note", "Statut", ""].map((h, i) => (
                  <th
                    key={h || i}
                    className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground ${h === "Localité" ? "hidden sm:table-cell" : h === "Note" ? "hidden md:table-cell" : ""}`}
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
                    Aucun témoignage.{" "}
                    <Link
                      href="/admin/testimonials/new"
                      className="text-primary underline-offset-2 hover:underline"
                    >
                      Ajouter le premier
                    </Link>
                    .
                  </td>
                </tr>
              ) : (
                rows.map((t) => (
                  <tr
                    key={t.id}
                    className="transition-colors hover:bg-muted/30"
                  >
                    <td className="px-4 py-3">
                      <div className="font-medium text-foreground">
                        {t.clientName}
                      </div>
                      <div className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                        {t.quote}
                      </div>
                    </td>
                    <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">
                      {t.locality ?? "—"}
                    </td>
                    <td className="hidden px-4 py-3 text-muted-foreground md:table-cell">
                      {"★".repeat(t.rating ?? 5)}
                    </td>
                    <td className="px-4 py-3">
                      <form action={toggleTestimonialPublishAction}>
                        <input type="hidden" name="id" value={t.id} />
                        <input
                          type="hidden"
                          name="current"
                          value={t.isPublished}
                        />
                        <button
                          type="submit"
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors hover:opacity-70 ${
                            t.isPublished
                              ? "bg-green-100 text-green-700"
                              : "bg-zinc-100 text-zinc-500"
                          }`}
                        >
                          {t.isPublished ? "Publié" : "Masqué"}
                        </button>
                      </form>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/testimonials/${t.id}`}
                          className="rounded-[--radius] px-2 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                        >
                          Modifier
                        </Link>
                        <form action={deleteTestimonialAction}>
                          <input type="hidden" name="id" value={t.id} />
                          <button
                            type="submit"
                            className="rounded-[--radius] px-2 py-1 text-xs font-medium text-destructive transition-colors hover:bg-destructive/10"
                            onClick={(e) => {
                              if (
                                !confirm(
                                  `Supprimer le témoignage de « ${t.clientName} » ?`,
                                )
                              )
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
