import { asc, eq, isNull } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { faqItems, services } from "@/lib/db/schema";
import { deleteFaqAction, toggleFaqPublishAction } from "./actions";

export const metadata: Metadata = { title: "FAQ — Admin" };

export default async function AdminFaqPage() {
  await verifySession();

  const [rows, serviceRows] = await Promise.all([
    db
      .select({
        id: faqItems.id,
        question: faqItems.question,
        serviceId: faqItems.serviceId,
        sortOrder: faqItems.sortOrder,
        isPublished: faqItems.isPublished,
      })
      .from(faqItems)
      .where(isNull(faqItems.serviceAreaPageId))
      .orderBy(asc(faqItems.sortOrder), asc(faqItems.id)),
    db
      .select({ id: services.id, title: services.title })
      .from(services)
      .orderBy(asc(services.sortOrder)),
  ]);

  const serviceMap = new Map(serviceRows.map((s) => [s.id, s.title]));

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-foreground">
            FAQ
          </h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {rows.length} question{rows.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Link
          href="/admin/faq/new"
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
                {["Question", "Service", "Ordre", "Statut", ""].map((h, i) => (
                  <th
                    key={h || i}
                    className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground ${h === "Service" ? "hidden md:table-cell" : h === "Ordre" ? "hidden sm:table-cell" : ""}`}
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
                    Aucune question.{" "}
                    <Link
                      href="/admin/faq/new"
                      className="text-primary underline-offset-2 hover:underline"
                    >
                      Créer la première
                    </Link>
                    .
                  </td>
                </tr>
              ) : (
                rows.map((item) => (
                  <tr
                    key={item.id}
                    className="transition-colors hover:bg-muted/30"
                  >
                    <td className="max-w-xs px-4 py-3 text-foreground">
                      <span className="line-clamp-2">{item.question}</span>
                    </td>
                    <td className="hidden px-4 py-3 text-xs text-muted-foreground md:table-cell">
                      {item.serviceId
                        ? (serviceMap.get(item.serviceId) ?? "—")
                        : "Globale"}
                    </td>
                    <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">
                      {item.sortOrder}
                    </td>
                    <td className="px-4 py-3">
                      <form action={toggleFaqPublishAction}>
                        <input type="hidden" name="id" value={item.id} />
                        <input
                          type="hidden"
                          name="current"
                          value={item.isPublished}
                        />
                        <button
                          type="submit"
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors hover:opacity-70 ${
                            item.isPublished
                              ? "bg-green-100 text-green-700"
                              : "bg-zinc-100 text-zinc-500"
                          }`}
                        >
                          {item.isPublished ? "Publié" : "Masqué"}
                        </button>
                      </form>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/faq/${item.id}`}
                          className="rounded-[--radius] px-2 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                        >
                          Modifier
                        </Link>
                        <form action={deleteFaqAction}>
                          <input type="hidden" name="id" value={item.id} />
                          <button
                            type="submit"
                            className="rounded-[--radius] px-2 py-1 text-xs font-medium text-destructive transition-colors hover:bg-destructive/10"
                            onClick={(e) => {
                              if (!confirm("Supprimer cette question ?"))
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
