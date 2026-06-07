"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { services } from "@/lib/db/schema";

const ServiceSchema = z.object({
  title: z.string().min(2, { error: "Titre requis." }).max(200).trim(),
  slug: z
    .string()
    .min(2, { error: "Slug requis." })
    .max(160)
    .trim()
    .regex(/^[a-z0-9-]+$/, {
      error: "Slug : lettres minuscules, chiffres et tirets uniquement.",
    }),
  summary: z.string().max(400).trim().optional(),
  bodyMarkdown: z.string().trim().optional(),
  seoTitle: z.string().max(70).trim().optional(),
  seoDescription: z.string().max(160).trim().optional(),
  sortOrder: z.coerce.number().int().min(0).default(0),
});

export type ServiceFormState =
  | {
      errors?: {
        title?: string[];
        slug?: string[];
        summary?: string[];
        seoTitle?: string[];
        seoDescription?: string[];
      };
      message?: string;
    }
  | undefined;

function toOptional(v: FormDataEntryValue | null) {
  const s = (v as string | null)?.trim();
  return s || undefined;
}

export async function createServiceAction(
  _state: ServiceFormState,
  formData: FormData,
): Promise<ServiceFormState> {
  await verifySession();

  const parsed = ServiceSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    summary: toOptional(formData.get("summary")),
    bodyMarkdown: toOptional(formData.get("bodyMarkdown")),
    seoTitle: toOptional(formData.get("seoTitle")),
    seoDescription: toOptional(formData.get("seoDescription")),
    sortOrder: formData.get("sortOrder"),
  });

  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  try {
    await db.insert(services).values({ ...parsed.data, isPublished: 0 });
  } catch {
    return { message: "Ce slug existe déjà. Choisissez-en un autre." };
  }

  revalidatePath("/services");
  redirect("/admin/services");
}

export async function updateServiceAction(
  _state: ServiceFormState,
  formData: FormData,
): Promise<ServiceFormState> {
  await verifySession();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return { message: "ID invalide." };

  const parsed = ServiceSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    summary: toOptional(formData.get("summary")),
    bodyMarkdown: toOptional(formData.get("bodyMarkdown")),
    seoTitle: toOptional(formData.get("seoTitle")),
    seoDescription: toOptional(formData.get("seoDescription")),
    sortOrder: formData.get("sortOrder"),
  });

  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  try {
    await db.update(services).set(parsed.data).where(eq(services.id, id));
  } catch {
    return { message: "Ce slug existe déjà. Choisissez-en un autre." };
  }

  revalidatePath("/services");
  revalidatePath(`/services/${parsed.data.slug}`);
  redirect("/admin/services");
}

export async function togglePublishAction(formData: FormData) {
  await verifySession();

  const id = Number(formData.get("id"));
  const current = Number(formData.get("current"));
  if (!Number.isInteger(id) || id <= 0) return;

  await db
    .update(services)
    .set({ isPublished: current === 1 ? 0 : 1 })
    .where(eq(services.id, id));

  revalidatePath("/admin/services");
  revalidatePath("/services");
}

export async function deleteServiceAction(formData: FormData) {
  await verifySession();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;

  await db.delete(services).where(eq(services.id, id));

  revalidatePath("/admin/services");
  revalidatePath("/services");
}
