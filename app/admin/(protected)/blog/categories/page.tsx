import { asc } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { blogCategories } from "@/lib/db/schema";
import { deleteCategoryAction } from "../actions";
import { CategoryAddForm } from "./category-add-form";

export const metadata: Metadata = { title: "Catégories blog — Admin" };

export default async function BlogCategoriesPage() {
  await verifySession();

  const rows = await db
    .select()
    .from(blogCategories)
    .orderBy(asc(blogCategories.name));

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6 flex items-center gap-2 text-sm">
        <Link
          href="/admin/blog"
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          Blog
        </Link>
        <span className="text-muted-foreground/40">/</span>
        <h1 className="font-semibold text-foreground">Catégories</h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Add form */}
        <div>
          <h2 className="mb-4 text-sm font-semibold text-foreground">
            Ajouter une catégorie
          </h2>
          <div className="rounded-[--radius] border border-border bg-background p-5">
            <CategoryAddForm />
          </div>
        </div>

        {/* List */}
        <div>
          <h2 className="mb-4 text-sm font-semibold text-foreground">
            {rows.length} catégorie{rows.length !== 1 ? "s" : ""}
          </h2>
          <div className="overflow-hidden rounded-[--radius] border border-border bg-background">
            {rows.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-muted-foreground">
                Aucune catégorie.
              </p>
            ) : (
              <ul className="divide-y divide-border">
                {rows.map((cat) => (
                  <li
                    key={cat.id}
                    className="flex items-center justify-between px-4 py-3"
                  >
                    <div>
                      <span className="text-sm font-medium text-foreground">
                        {cat.name}
                      </span>
                      <span className="ml-2 font-mono text-xs text-muted-foreground">
                        {cat.slug}
                      </span>
                    </div>
                    <form action={deleteCategoryAction}>
                      <input type="hidden" name="id" value={cat.id} />
                      <button
                        type="submit"
                        className="rounded-[--radius] px-2 py-1 text-xs font-medium text-destructive transition-colors hover:bg-destructive/10"
                        onClick={(e) => {
                          if (
                            !confirm(`Supprimer la catégorie « ${cat.name} » ?`)
                          )
                            e.preventDefault();
                        }}
                      >
                        Supprimer
                      </button>
                    </form>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
