"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { testimonials } from "@/lib/db/schema";

const TestimonialSchema = z.object({
  clientName: z
    .string()
    .min(2, { error: "Nom du client requis." })
    .max(120)
    .trim(),
  locality: z.string().max(100).trim().optional(),
  rating: z.coerce.number().int().min(1).max(5).optional(),
  quote: z.string().min(10, { error: "Témoignage requis." }).trim(),
  sortOrder: z.coerce.number().int().min(0).default(0),
});

export type TestimonialFormState =
  | {
      errors?: {
        clientName?: string[];
        locality?: string[];
        rating?: string[];
        quote?: string[];
        sortOrder?: string[];
      };
      message?: string;
    }
  | undefined;

function toOpt(v: FormDataEntryValue | null) {
  const s = (v as string | null)?.trim();
  return s || undefined;
}

export async function createTestimonialAction(
  _state: TestimonialFormState,
  formData: FormData,
): Promise<TestimonialFormState> {
  await verifySession();

  const ratingRaw = formData.get("rating");
  const parsed = TestimonialSchema.safeParse({
    clientName: formData.get("clientName"),
    locality: toOpt(formData.get("locality")),
    rating: ratingRaw && String(ratingRaw).trim() ? ratingRaw : undefined,
    quote: formData.get("quote"),
    sortOrder: formData.get("sortOrder"),
  });

  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  await db.insert(testimonials).values({ ...parsed.data, isPublished: 0 });

  revalidatePath("/");
  redirect("/admin/testimonials");
}

export async function updateTestimonialAction(
  _state: TestimonialFormState,
  formData: FormData,
): Promise<TestimonialFormState> {
  await verifySession();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return { message: "ID invalide." };

  const ratingRaw = formData.get("rating");
  const parsed = TestimonialSchema.safeParse({
    clientName: formData.get("clientName"),
    locality: toOpt(formData.get("locality")),
    rating: ratingRaw && String(ratingRaw).trim() ? ratingRaw : undefined,
    quote: formData.get("quote"),
    sortOrder: formData.get("sortOrder"),
  });

  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  await db.update(testimonials).set(parsed.data).where(eq(testimonials.id, id));

  revalidatePath("/");
  redirect("/admin/testimonials");
}

export async function toggleTestimonialPublishAction(formData: FormData) {
  await verifySession();

  const id = Number(formData.get("id"));
  const current = Number(formData.get("current"));
  if (!Number.isInteger(id) || id <= 0) return;

  await db
    .update(testimonials)
    .set({ isPublished: current === 1 ? 0 : 1 })
    .where(eq(testimonials.id, id));

  revalidatePath("/admin/testimonials");
  revalidatePath("/");
}

export async function deleteTestimonialAction(formData: FormData) {
  await verifySession();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;

  await db.delete(testimonials).where(eq(testimonials.id, id));

  revalidatePath("/admin/testimonials");
  revalidatePath("/");
}
