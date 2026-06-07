import { desc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaSection } from "@/components/home/cta-section";
import { db } from "@/lib/db";
import { blogCategories, blogPosts } from "@/lib/db/schema";

export const metadata: Metadata = {
  title: "Blog — Diagnostic Infiltration",
  description:
    "Conseils d'experts sur les infiltrations d'eau, l'humidité et la détection de fuites en Suisse romande.",
};

export default async function BlogPage() {
  const posts = await db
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
    .orderBy(desc(blogPosts.publishedAt));

  const categories = await db.select().from(blogCategories);

  const catMap = new Map(categories.map((c) => [c.id, c.name]));

  return (
    <>
      <section className="border-b border-border/60 bg-secondary/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Blog
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            Conseils d&apos;experts, guides pratiques et actualités sur le
            diagnostic d&apos;infiltration en Suisse romande.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {posts.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground">
              Aucun article publié pour l&apos;instant.
            </p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="flex flex-col rounded-[--radius] border border-border bg-background transition-colors hover:border-primary/30"
                >
                  <div className="flex flex-1 flex-col p-6">
                    {post.categoryId && catMap.get(post.categoryId) && (
                      <span className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">
                        {catMap.get(post.categoryId)}
                      </span>
                    )}
                    <h2 className="mb-3 text-base font-semibold leading-snug text-foreground">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="hover:text-primary transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h2>
                    {post.excerpt && (
                      <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                        {post.excerpt}
                      </p>
                    )}
                    <div className="mt-4 flex items-center justify-between">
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
                        className="text-xs font-medium text-primary hover:underline"
                      >
                        Lire →
                      </Link>
                    </div>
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
