import { desc } from "drizzle-orm";
import type { Metadata } from "next";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { redirects } from "@/lib/db/schema";
import { deleteRedirectAction, toggleRedirectActiveAction } from "./actions";
import { RedirectAddForm } from "./redirect-add-form";

export const metadata: Metadata = { title: "Redirections — Admin" };

export default async function AdminRedirectsPage() {
  await verifySession();

  const rows = await db
    .select()
    .from(redirects)
    .orderBy(desc(redirects.createdAt));

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Redirections
        </h1>
        <p className="mt-0.5 text-sm text-muted-foreground">
          {rows.length} règle{rows.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Add form */}
      <div className="mb-8 max-w-2xl rounded-[--radius] border border-border bg-background p-5">
        <h2 className="mb-4 text-sm font-semibold text-foreground">
          Ajouter une règle
        </h2>
        <RedirectAddForm />
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-[--radius] border border-border bg-background">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                {["Source", "Destination", "Code", "Statut", ""].map((h, i) => (
                  <th
                    key={h || i}
                    className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground ${h === "Code" ? "hidden sm:table-cell" : ""}`}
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
                    Aucune règle de redirection.
                  </td>
                </tr>
              ) : (
                rows.map((r) => (
                  <tr
                    key={r.id}
                    className={`transition-colors hover:bg-muted/30 ${!r.isActive ? "opacity-50" : ""}`}
                  >
                    <td className="px-4 py-3 font-mono text-xs text-foreground">
                      {r.fromPath}
                    </td>
                    <td className="max-w-xs px-4 py-3 font-mono text-xs text-muted-foreground">
                      <span className="line-clamp-1">{r.toPath}</span>
                    </td>
                    <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">
                      {r.statusCode}
                    </td>
                    <td className="px-4 py-3">
                      <form action={toggleRedirectActiveAction}>
                        <input type="hidden" name="id" value={r.id} />
                        <input
                          type="hidden"
                          name="current"
                          value={r.isActive}
                        />
                        <button
                          type="submit"
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors hover:opacity-70 ${
                            r.isActive
                              ? "bg-green-100 text-green-700"
                              : "bg-zinc-100 text-zinc-500"
                          }`}
                        >
                          {r.isActive ? "Actif" : "Désactivé"}
                        </button>
                      </form>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <form action={deleteRedirectAction}>
                        <input type="hidden" name="id" value={r.id} />
                        <button
                          type="submit"
                          className="rounded-[--radius] px-2 py-1 text-xs font-medium text-destructive transition-colors hover:bg-destructive/10"
                          onClick={(e) => {
                            if (
                              !confirm(
                                `Supprimer la règle ${r.fromPath} → ${r.toPath} ?`,
                              )
                            )
                              e.preventDefault();
                          }}
                        >
                          Supprimer
                        </button>
                      </form>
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
