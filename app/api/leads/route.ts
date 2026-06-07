import { NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { leads } from '@/lib/db/schema'

const LeadSchema = z.object({
  fullName: z.string().min(2, { error: 'Nom requis (2 caractères min.)' }).max(120).trim(),
  email: z.email({ error: 'Adresse email invalide.' }),
  phone: z.string().min(7, { error: 'Numéro de téléphone requis.' }).max(30).trim(),
  serviceSlug: z.string().max(160).trim().optional(),
  areaSlug: z.string().max(160).trim().optional(),
  message: z.string().max(2000).trim().optional(),
  preferredContactMethod: z
    .enum(['phone', 'email', 'whatsapp'])
    .default('phone'),
  sourcePage: z.string().max(500).optional(),
  utmSource: z.string().max(100).optional(),
  utmMedium: z.string().max(100).optional(),
  utmCampaign: z.string().max(150).optional(),
})

export async function POST(req: Request) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json(
      { ok: false, error: 'INVALID_JSON' },
      { status: 400 },
    )
  }

  const parsed = LeadSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'VALIDATION_ERROR', issues: parsed.error.flatten() },
      { status: 400 },
    )
  }

  await db.insert(leads).values(parsed.data)

  return NextResponse.json({ ok: true }, { status: 201 })
}
