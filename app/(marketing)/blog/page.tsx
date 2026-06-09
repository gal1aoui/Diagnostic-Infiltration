import { desc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { CtaSection } from "@/components/home/cta-section";
import { REQUIRED_BLOG_TOPICS } from "@/lib/brief-content";
import { db } from "@/lib/db";
import { blogCategories, blogPosts } from "@/lib/db/schema";

export const metadata: Metadata = {
  title: "Blog expertise | Diagnostic Infiltration",
  description:
    "Conseils d'experts sur les infiltrations d'eau, l'humidité, les devis d'étanchéité et l'aide à la décision avant travaux.",
};

export default async function BlogPage() {
  await connection();

  const [posts, categories] = await Promise.all([
    db
      .select({
        id: blogPosts.id,
        slug: blogPosts.slug,
        title: blogPosts.title,
        excerpt: blogPosts.excerpt,
        publishedAt: blogPosts.publishedAt,
        categoryId: blogPosts.categoryId,
      })
      .from(blogPosts)
      .where(eq(blogPosts.isPublished, 1))
      .orderBy(desc(blogPosts.publishedAt))
      .catch(() => []),
    db
      .select()
      .from(blogCategories)
      .catch(() => []),
  ]);

  const catMap = new Map(
    categories.map((category) => [category.id, category.name]),
  );

  return (
    <>
      <section className="border-b border-border/70 bg-secondary/35 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
            Blog expertise
          </p>
          <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Comprendre les infiltrations avant de décider.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            Guides pratiques, analyses de devis et éclairages techniques pour
            propriétaires, PPE, régies et investisseurs.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {posts.length === 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {REQUIRED_BLOG_TOPICS.map((topic) => (
                <article
                  key={topic}
                  className="rounded-[--radius] border border-border bg-background p-6"
                >
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
                    Sujet recommandé
                  </p>
                  <h2 className="text-base font-semibold leading-snug text-foreground">
                    {topic}
                  </h2>
                </article>
              ))}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="flex min-h-[260px] flex-col rounded-[--radius] border border-border bg-background p-6 transition-colors hover:border-primary/40"
                >
                  {post.categoryId && catMap.get(post.categoryId) && (
                    <span className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
                      {catMap.get(post.categoryId)}
                    </span>
                  )}
                  <h2 className="text-lg font-semibold leading-snug text-foreground">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="transition-colors hover:text-primary"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  {post.excerpt && (
                    <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
                      {post.excerpt}
                    </p>
                  )}
                  <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4">
                    {post.publishedAt && (
                      <time className="text-xs text-muted-foreground">
                        {post.publishedAt.toLocaleDateString("fr-CH", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </time>
                    )}
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-xs font-semibold text-primary hover:underline"
                    >
                      Lire
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
