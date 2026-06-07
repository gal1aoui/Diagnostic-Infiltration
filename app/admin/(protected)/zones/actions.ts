"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { areas } from "@/lib/db/schema";

const AreaSchema = z.object({
  name: z.string().min(2, { error: "Nom requis." }).max(120).trim(),
  slug: z
    .string()
    .min(2, { error: "Slug requis." })
    .max(160)
    .trim()
    .regex(/^[a-z0-9-]+$/, {
      error: "Slug : lettres minuscules, chiffres et tirets uniquement.",
    }),
  canton: z.string().max(50).trim().optional(),
  summary: z.string().max(400).trim().optional(),
  bodyMarkdown: z.string().trim().optional(),
  seoTitle: z.string().max(70).trim().optional(),
  seoDescription: z.string().max(160).trim().optional(),
});

export type AreaFormState =
  | {
      errors?: {
        name?: string[];
        slug?: string[];
        canton?: string[];
        summary?: string[];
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

export async function createAreaAction(
  _state: AreaFormState,
  formData: FormData,
): Promise<AreaFormState> {
  await verifySession();

  const parsed = AreaSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    canton: toOpt(formData.get("canton")),
    summary: toOpt(formData.get("summary")),
    bodyMarkdown: toOpt(formData.get("bodyMarkdown")),
    seoTitle: toOpt(formData.get("seoTitle")),
    seoDescription: toOpt(formData.get("seoDescription")),
  });

  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  try {
    await db.insert(areas).values({ ...parsed.data, isPublished: 0 });
  } catch {
    return { message: "Ce slug existe déjà. Choisissez-en un autre." };
  }

  revalidatePath("/zones");
  redirect("/admin/zones");
}

export async function updateAreaAction(
  _state: AreaFormState,
  formData: FormData,
): Promise<AreaFormState> {
  await verifySession();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return { message: "ID invalide." };

  const parsed = AreaSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    canton: toOpt(formData.get("canton")),
    summary: toOpt(formData.get("summary")),
    bodyMarkdown: toOpt(formData.get("bodyMarkdown")),
    seoTitle: toOpt(formData.get("seoTitle")),
    seoDescription: toOpt(formData.get("seoDescription")),
  });

  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  try {
    await db.update(areas).set(parsed.data).where(eq(areas.id, id));
  } catch {
    return { message: "Ce slug existe déjà. Choisissez-en un autre." };
  }

  revalidatePath("/zones");
  revalidatePath(`/zones/${parsed.data.slug}`);
  redirect("/admin/zones");
}

export async function toggleAreaPublishAction(formData: FormData) {
  await verifySession();

  const id = Number(formData.get("id"));
  const current = Number(formData.get("current"));
  if (!Number.isInteger(id) || id <= 0) return;

  await db
    .update(areas)
    .set({ isPublished: current === 1 ? 0 : 1 })
    .where(eq(areas.id, id));

  revalidatePath("/admin/zones");
  revalidatePath("/zones");
}

export async function deleteAreaAction(formData: FormData) {
  await verifySession();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;

  await db.delete(areas).where(eq(areas.id, id));

  revalidatePath("/admin/zones");
  revalidatePath("/zones");
}
