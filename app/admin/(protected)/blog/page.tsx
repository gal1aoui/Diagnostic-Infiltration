import { asc, desc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { blogCategories, blogPosts } from "@/lib/db/schema";
import { deletePostAction, togglePostPublishAction } from "./actions";

export const metadata: Metadata = { title: "Blog — Admin" };

export default async function AdminBlogPage() {
  await verifySession();

  const [posts, categories] = await Promise.all([
    db
      .select({
        id: blogPosts.id,
        title: blogPosts.title,
        slug: blogPosts.slug,
        categoryId: blogPosts.categoryId,
        isPublished: blogPosts.isPublished,
        publishedAt: blogPosts.publishedAt,
        createdAt: blogPosts.createdAt,
      })
      .from(blogPosts)
      .orderBy(desc(blogPosts.createdAt)),
    db
      .select({ id: blogCategories.id, name: blogCategories.name })
      .from(blogCategories)
      .orderBy(asc(blogCategories.name)),
  ]);

  const catMap = new Map(categories.map((c) => [c.id, c.name]));

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-foreground">
            Blog
          </h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {posts.length} article{posts.length !== 1 ? "s" : ""}
            {" · "}
            <Link
              href="/admin/blog/categories"
              className="text-primary hover:underline"
            >
              Gérer les catégories
            </Link>
          </p>
        </div>
        <Link
          href="/admin/blog/new"
          className="rounded-[--radius] bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          + Nouvel article
        </Link>
      </div>

      <div className="overflow-hidden rounded-[--radius] border border-border bg-background">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                {["Titre", "Catégorie", "Date", "Statut", ""].map((h, i) => (
                  <th
                    key={h || i}
                    className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground ${h === "Catégorie" ? "hidden md:table-cell" : h === "Date" ? "hidden lg:table-cell" : ""}`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {posts.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-12 text-center text-sm text-muted-foreground"
                  >
                    Aucun article.{" "}
                    <Link
                      href="/admin/blog/new"
                      className="text-primary underline-offset-2 hover:underline"
                    >
                      Rédiger le premier
                    </Link>
                    .
                  </td>
                </tr>
              ) : (
                posts.map((post) => (
                  <tr
                    key={post.id}
                    className="transition-colors hover:bg-muted/30"
                  >
                    <td className="px-4 py-3">
                      <div className="font-medium text-foreground">
                        {post.title}
                      </div>
                      <div className="mt-0.5 font-mono text-xs text-muted-foreground">
                        {post.slug}
                      </div>
                    </td>
                    <td className="hidden px-4 py-3 text-xs text-muted-foreground md:table-cell">
                      {post.categoryId
                        ? (catMap.get(post.categoryId) ?? "—")
                        : "—"}
                    </td>
                    <td className="hidden whitespace-nowrap px-4 py-3 text-xs text-muted-foreground lg:table-cell">
                      {post.publishedAt
                        ? post.publishedAt.toLocaleDateString("fr-CH")
                        : "—"}
                    </td>
                    <td className="px-4 py-3">
                      <form action={togglePostPublishAction}>
                        <input type="hidden" name="id" value={post.id} />
                        <input
                          type="hidden"
                          name="current"
                          value={post.isPublished}
                        />
                        <button
                          type="submit"
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors hover:opacity-70 ${
                            post.isPublished
                              ? "bg-green-100 text-green-700"
                              : "bg-zinc-100 text-zinc-500"
                          }`}
                        >
                          {post.isPublished ? "Publié" : "Brouillon"}
                        </button>
                      </form>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/blog/${post.slug}`}
                          target="_blank"
                          rel="noopener"
                          className="rounded-[--radius] px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                          title="Voir l'article"
                        >
                          ↗
                        </Link>
                        <Link
                          href={`/admin/blog/${post.id}`}
                          className="rounded-[--radius] px-2 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                        >
                          Modifier
                        </Link>
                        <form action={deletePostAction}>
                          <input type="hidden" name="id" value={post.id} />
                          <button
                            type="submit"
                            className="rounded-[--radius] px-2 py-1 text-xs font-medium text-destructive transition-colors hover:bg-destructive/10"
                            onClick={(e) => {
                              if (!confirm(`Supprimer « ${post.title} » ?`))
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
