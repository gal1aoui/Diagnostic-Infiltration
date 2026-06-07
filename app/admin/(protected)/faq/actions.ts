"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { faqItems } from "@/lib/db/schema";

const FaqSchema = z.object({
  question: z.string().min(5, { error: "Question requise." }).max(500).trim(),
  answer: z.string().min(5, { error: "Réponse requise." }).trim(),
  serviceId: z.coerce.number().int().positive().optional(),
  sortOrder: z.coerce.number().int().min(0).default(0),
});

export type FaqFormState =
  | {
      errors?: {
        question?: string[];
        answer?: string[];
        sortOrder?: string[];
      };
      message?: string;
    }
  | undefined;

export async function createFaqAction(
  _state: FaqFormState,
  formData: FormData,
): Promise<FaqFormState> {
  await verifySession();

  const serviceIdRaw = formData.get("serviceId");
  const parsed = FaqSchema.safeParse({
    question: formData.get("question"),
    answer: formData.get("answer"),
    serviceId:
      serviceIdRaw && String(serviceIdRaw).trim() ? serviceIdRaw : undefined,
    sortOrder: formData.get("sortOrder"),
  });

  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  await db.insert(faqItems).values({
    ...parsed.data,
    isPublished: 1,
  });

  revalidatePath("/");
  redirect("/admin/faq");
}

export async function updateFaqAction(
  _state: FaqFormState,
  formData: FormData,
): Promise<FaqFormState> {
  await verifySession();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return { message: "ID invalide." };

  const serviceIdRaw = formData.get("serviceId");
  const parsed = FaqSchema.safeParse({
    question: formData.get("question"),
    answer: formData.get("answer"),
    serviceId:
      serviceIdRaw && String(serviceIdRaw).trim() ? serviceIdRaw : undefined,
    sortOrder: formData.get("sortOrder"),
  });

  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  await db.update(faqItems).set(parsed.data).where(eq(faqItems.id, id));

  revalidatePath("/");
  redirect("/admin/faq");
}

export async function toggleFaqPublishAction(formData: FormData) {
  await verifySession();

  const id = Number(formData.get("id"));
  const current = Number(formData.get("current"));
  if (!Number.isInteger(id) || id <= 0) return;

  await db
    .update(faqItems)
    .set({ isPublished: current === 1 ? 0 : 1 })
    .where(eq(faqItems.id, id));

  revalidatePath("/admin/faq");
  revalidatePath("/");
}

export async function deleteFaqAction(formData: FormData) {
  await verifySession();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;

  await db.delete(faqItems).where(eq(faqItems.id, id));

  revalidatePath("/admin/faq");
  revalidatePath("/");
}
