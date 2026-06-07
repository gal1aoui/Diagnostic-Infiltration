import { asc } from "drizzle-orm";
import type { Metadata } from "next";
import { BlogPostForm } from "@/components/admin/blog-post-form";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { blogCategories } from "@/lib/db/schema";
import { createPostAction } from "../actions";

export const metadata: Metadata = { title: "Nouvel article — Admin" };

export default async function NewPostPage() {
  await verifySession();

  const categories = await db
    .select({ id: blogCategories.id, name: blogCategories.name })
    .from(blogCategories)
    .orderBy(asc(blogCategories.name));

  return (
    <BlogPostForm
      action={createPostAction}
      heading="Nouvel article"
      categories={categories}
    />
  );
}
