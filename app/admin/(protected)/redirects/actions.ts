"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { redirects } from "@/lib/db/schema";

const RedirectSchema = z.object({
  fromPath: z
    .string()
    .min(1, { error: "Chemin source requis." })
    .max(500)
    .trim()
    .startsWith("/", { error: "Le chemin doit commencer par /." }),
  toPath: z.string().min(1, { error: "Chemin cible requis." }).max(500).trim(),
  statusCode: z.coerce
    .number()
    .int()
    .refine((n) => n === 301 || n === 302, {
      error: "Code : 301 ou 302.",
    })
    .default(301),
});

export type RedirectFormState =
  | {
      errors?: {
        fromPath?: string[];
        toPath?: string[];
        statusCode?: string[];
      };
      message?: string;
    }
  | undefined;

export async function createRedirectAction(
  _state: RedirectFormState,
  formData: FormData,
): Promise<RedirectFormState> {
  await verifySession();

  const parsed = RedirectSchema.safeParse({
    fromPath: formData.get("fromPath"),
    toPath: formData.get("toPath"),
    statusCode: formData.get("statusCode"),
  });

  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  try {
    await db.insert(redirects).values({ ...parsed.data, isActive: 1 });
  } catch {
    return { message: "Ce chemin source existe déjà." };
  }

  revalidatePath("/admin/redirects");
  return undefined;
}

export async function toggleRedirectActiveAction(formData: FormData) {
  await verifySession();

  const id = Number(formData.get("id"));
  const current = Number(formData.get("current"));
  if (!Number.isInteger(id) || id <= 0) return;

  await db
    .update(redirects)
    .set({ isActive: current === 1 ? 0 : 1 })
    .where(eq(redirects.id, id));

  revalidatePath("/admin/redirects");
}

export async function deleteRedirectAction(formData: FormData) {
  await verifySession();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;

  await db.delete(redirects).where(eq(redirects.id, id));
  revalidatePath("/admin/redirects");
}
