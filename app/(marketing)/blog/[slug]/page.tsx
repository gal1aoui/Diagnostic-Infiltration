import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaSection } from "@/components/home/cta-section";
import { FaqSection } from "@/components/home/faq-section";
import { db } from "@/lib/db";
import { blogPosts } from "@/lib/db/schema";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [post] = await db
    .select({
      title: blogPosts.title,
      seoTitle: blogPosts.seoTitle,
      seoDescription: blogPosts.seoDescription,
    })
    .from(blogPosts)
    .where(eq(blogPosts.slug, slug))
    .limit(1);

  if (!post) return { title: "Article introuvable" };

  return {
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? undefined,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [post] = await db
    .select()
    .from(blogPosts)
    .where(eq(blogPosts.slug, slug))
    .limit(1);

  if (!post || !post.isPublished) notFound();

  return (
    <>
      {/* Hero */}
      <section className="border-b border-border/60 bg-secondary/30 py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-3 text-sm text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-foreground">
              Accueil
            </Link>
            <span className="mx-2 text-muted-foreground/40">/</span>
            <Link
              href="/blog"
              className="transition-colors hover:text-foreground"
            >
              Blog
            </Link>
            <span className="mx-2 text-muted-foreground/40">/</span>
            <span>{post.title}</span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {post.title}
          </h1>

          {post.publishedAt && (
            <time className="mt-3 block text-sm text-muted-foreground">
              {post.publishedAt.toLocaleDateString("fr-CH", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
          )}

          {post.excerpt && (
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {post.excerpt}
            </p>
          )}
        </div>
      </section>

      {/* Body */}
      {post.bodyMarkdown && (
        <section className="py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="prose prose-sm max-w-none">
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-foreground">
                {post.bodyMarkdown}
              </pre>
            </div>
          </div>
        </section>
      )}

      <FaqSection />
      <CtaSection />
    </>
  );
}
