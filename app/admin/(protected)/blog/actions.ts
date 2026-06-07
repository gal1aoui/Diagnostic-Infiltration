"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { blogCategories, blogPosts } from "@/lib/db/schema";

// ── Post schema ───────────────────────────────────────────────────────────────

const PostSchema = z.object({
  title: z.string().min(2, { error: "Titre requis." }).max(200).trim(),
  slug: z
    .string()
    .min(2, { error: "Slug requis." })
    .max(200)
    .trim()
    .regex(/^[a-z0-9-]+$/, {
      error: "Slug : lettres minuscules, chiffres et tirets uniquement.",
    }),
  excerpt: z.string().max(500).trim().optional(),
  bodyMarkdown: z.string().trim().optional(),
  categoryId: z.coerce.number().int().positive().optional(),
  publishedAt: z
    .string()
    .optional()
    .transform((v) => (v ? new Date(v) : undefined)),
  seoTitle: z.string().max(70).trim().optional(),
  seoDescription: z.string().max(160).trim().optional(),
});

export type PostFormState =
  | {
      errors?: {
        title?: string[];
        slug?: string[];
        excerpt?: string[];
        seoTitle?: string[];
        seoDescription?: string[];
      };
      message?: string;
    }
  | undefined;

function toOpt(v: FormDataEntryValue | null) {
  const s = (v as string | null)?.trim();
  return s || undefined;
}

export async function createPostAction(
  _state: PostFormState,
  formData: FormData,
): Promise<PostFormState> {
  await verifySession();

  const catRaw = formData.get("categoryId");
  const parsed = PostSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    excerpt: toOpt(formData.get("excerpt")),
    bodyMarkdown: toOpt(formData.get("bodyMarkdown")),
    categoryId: catRaw && String(catRaw).trim() ? catRaw : undefined,
    publishedAt: toOpt(formData.get("publishedAt")),
    seoTitle: toOpt(formData.get("seoTitle")),
    seoDescription: toOpt(formData.get("seoDescription")),
  });

  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  try {
    await db.insert(blogPosts).values({ ...parsed.data, isPublished: 0 });
  } catch {
    return { message: "Ce slug existe déjà. Choisissez-en un autre." };
  }

  revalidatePath("/blog");
  redirect("/admin/blog");
}

export async function updatePostAction(
  _state: PostFormState,
  formData: FormData,
): Promise<PostFormState> {
  await verifySession();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return { message: "ID invalide." };

  const catRaw = formData.get("categoryId");
  const parsed = PostSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    excerpt: toOpt(formData.get("excerpt")),
    bodyMarkdown: toOpt(formData.get("bodyMarkdown")),
    categoryId: catRaw && String(catRaw).trim() ? catRaw : undefined,
    publishedAt: toOpt(formData.get("publishedAt")),
    seoTitle: toOpt(formData.get("seoTitle")),
    seoDescription: toOpt(formData.get("seoDescription")),
  });

  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  try {
    await db.update(blogPosts).set(parsed.data).where(eq(blogPosts.id, id));
  } catch {
    return { message: "Ce slug existe déjà. Choisissez-en un autre." };
  }

  revalidatePath("/blog");
  revalidatePath(`/blog/${parsed.data.slug}`);
  redirect("/admin/blog");
}

export async function togglePostPublishAction(formData: FormData) {
  await verifySession();

  const id = Number(formData.get("id"));
  const current = Number(formData.get("current"));
  if (!Number.isInteger(id) || id <= 0) return;

  const now = new Date();
  await db
    .update(blogPosts)
    .set({
      isPublished: current === 1 ? 0 : 1,
      publishedAt: current === 1 ? undefined : now,
    })
    .where(eq(blogPosts.id, id));

  revalidatePath("/admin/blog");
  revalidatePath("/blog");
}

export async function deletePostAction(formData: FormData) {
  await verifySession();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;

  await db.delete(blogPosts).where(eq(blogPosts.id, id));
  revalidatePath("/admin/blog");
  revalidatePath("/blog");
}

// ── Category actions ──────────────────────────────────────────────────────────

const CategorySchema = z.object({
  name: z.string().min(2, { error: "Nom requis." }).max(120).trim(),
  slug: z
    .string()
    .min(2, { error: "Slug requis." })
    .max(120)
    .trim()
    .regex(/^[a-z0-9-]+$/, { error: "Slug invalide." }),
});

export type CategoryFormState =
  | { errors?: { name?: string[]; slug?: string[] }; message?: string }
  | undefined;

export async function createCategoryAction(
  _state: CategoryFormState,
  formData: FormData,
): Promise<CategoryFormState> {
  await verifySession();

  const parsed = CategorySchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
  });

  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  try {
    await db.insert(blogCategories).values(parsed.data);
  } catch {
    return { message: "Ce slug existe déjà." };
  }

  revalidatePath("/admin/blog/categories");
  return undefined;
}

export async function deleteCategoryAction(formData: FormData) {
  await verifySession();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;

  await db.delete(blogCategories).where(eq(blogCategories.id, id));
  revalidatePath("/admin/blog/categories");
}
