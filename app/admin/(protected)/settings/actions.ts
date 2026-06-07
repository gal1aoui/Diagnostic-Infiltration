"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { siteSettings } from "@/lib/db/schema";

const SettingsSchema = z.object({
  businessName: z.string().max(200).trim().optional(),
  phone: z.string().max(30).trim().optional(),
  whatsapp: z.string().max(30).trim().optional(),
  email: z.string().max(254).trim().optional(),
  address: z.string().max(300).trim().optional(),
  gaId: z.string().max(30).trim().optional(),
  gscVerification: z.string().max(100).trim().optional(),
  schemaLatitude: z.string().max(20).trim().optional(),
  schemaLongitude: z.string().max(20).trim().optional(),
});

export type SettingsFormState = { ok?: boolean; message?: string } | undefined;

function toOpt(v: FormDataEntryValue | null) {
  const s = (v as string | null)?.trim();
  return s || undefined;
}

export async function updateSettingsAction(
  _state: SettingsFormState,
  formData: FormData,
): Promise<SettingsFormState> {
  await verifySession();

  const parsed = SettingsSchema.safeParse({
    businessName: toOpt(formData.get("businessName")),
    phone: toOpt(formData.get("phone")),
    whatsapp: toOpt(formData.get("whatsapp")),
    email: toOpt(formData.get("email")),
    address: toOpt(formData.get("address")),
    gaId: toOpt(formData.get("gaId")),
    gscVerification: toOpt(formData.get("gscVerification")),
    schemaLatitude: toOpt(formData.get("schemaLatitude")),
    schemaLongitude: toOpt(formData.get("schemaLongitude")),
  });

  if (!parsed.success) return { message: "Données invalides." };

  const [existing] = await db
    .select({ id: siteSettings.id })
    .from(siteSettings)
    .limit(1);

  if (existing) {
    await db.update(siteSettings).set(parsed.data);
  } else {
    await db
      .insert(siteSettings)
      .values({ ...parsed.data, siteKey: "default" });
  }

  revalidatePath("/");

  return { ok: true, message: "Réglages enregistrés." };
}
