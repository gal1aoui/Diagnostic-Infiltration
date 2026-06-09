import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { leadAttachments, leads } from "@/lib/db/schema";
import {
  LEAD_UPLOAD_MAX_FILES,
  saveLeadUpload,
  validateLeadUpload,
} from "@/lib/lead-uploads";

const LeadSchema = z.object({
  fullName: z
    .string()
    .min(2, { error: "Nom requis (2 caractères min.)." })
    .max(120)
    .trim(),
  email: z.email({ error: "Adresse email invalide." }),
  phone: z
    .string()
    .min(7, { error: "Numéro de téléphone requis." })
    .max(30)
    .trim(),
  serviceSlug: z.string().max(160).trim().optional(),
  areaSlug: z.string().max(160).trim().optional(),
  message: z.string().max(2000).trim().optional(),
  preferredContactMethod: z
    .enum(["phone", "email", "whatsapp"])
    .default("phone"),
  sourcePage: z.string().max(500).optional(),
  utmSource: z.string().max(100).optional(),
  utmMedium: z.string().max(100).optional(),
  utmCampaign: z.string().max(150).optional(),
});

function toOptional(value: unknown) {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed || undefined;
}

function payloadFromFormData(formData: FormData) {
  return {
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    serviceSlug: toOptional(formData.get("serviceSlug")),
    areaSlug: toOptional(formData.get("areaSlug")),
    message: toOptional(formData.get("message")),
    preferredContactMethod:
      toOptional(formData.get("preferredContactMethod")) ?? "phone",
    sourcePage: toOptional(formData.get("sourcePage")),
    utmSource: toOptional(formData.get("utmSource")),
    utmMedium: toOptional(formData.get("utmMedium")),
    utmCampaign: toOptional(formData.get("utmCampaign")),
  };
}

function filesFromFormData(formData: FormData) {
  return formData
    .getAll("photos")
    .filter(
      (value): value is File =>
        value instanceof File && Boolean(value.name) && value.size > 0,
    );
}

async function createLead(payload: unknown, photos: File[] = []) {
  if (photos.length > LEAD_UPLOAD_MAX_FILES) {
    return NextResponse.json(
      { ok: false, error: "TOO_MANY_FILES" },
      { status: 400 },
    );
  }

  for (const photo of photos) {
    const uploadError = validateLeadUpload(photo);
    if (uploadError === "TYPE") {
      return NextResponse.json(
        { ok: false, error: "INVALID_FILE_TYPE" },
        { status: 400 },
      );
    }

    if (uploadError === "SIZE") {
      return NextResponse.json(
        { ok: false, error: "FILE_TOO_LARGE" },
        { status: 400 },
      );
    }
  }

  const parsed = LeadSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "VALIDATION_ERROR", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const [inserted] = await db.insert(leads).values(parsed.data).$returningId();

  if (photos.length > 0) {
    const savedPhotos = await Promise.all(photos.map(saveLeadUpload));
    await db.insert(leadAttachments).values(
      savedPhotos.map((photo) => ({
        leadId: inserted.id,
        ...photo,
      })),
    );
  }

  return NextResponse.json({ ok: true, leadId: inserted.id }, { status: 201 });
}

export async function POST(req: Request) {
  const contentType = req.headers.get("content-type") ?? "";

  if (contentType.includes("multipart/form-data")) {
    let formData: FormData;
    try {
      formData = await req.formData();
    } catch {
      return NextResponse.json(
        { ok: false, error: "INVALID_FORM" },
        { status: 400 },
      );
    }

    return createLead(
      payloadFromFormData(formData),
      filesFromFormData(formData),
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "INVALID_JSON" },
      { status: 400 },
    );
  }

  return createLead(body);
}
