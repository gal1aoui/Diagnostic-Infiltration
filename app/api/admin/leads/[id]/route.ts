import { eq } from "drizzle-orm";
import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { leadEvents, leads } from "@/lib/db/schema";
import { getSession } from "@/lib/session";

const PatchSchema = z.object({
  status: z.enum(["new", "contacted", "in_progress", "closed", "spam"]),
  notes: z.string().trim().max(2000).optional(),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await getSession();
  if (!session?.adminId) {
    return NextResponse.json(
      { ok: false, error: "UNAUTHORIZED" },
      { status: 401 },
    );
  }

  const { id } = await params;
  const leadId = Number(id);
  if (!Number.isInteger(leadId) || leadId <= 0) {
    return NextResponse.json(
      { ok: false, error: "INVALID_ID" },
      { status: 400 },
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

  const parsed = PatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "VALIDATION_ERROR", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const { status, notes } = parsed.data;

  await db.update(leads).set({ status }).where(eq(leads.id, leadId));

  if (notes) {
    await db.insert(leadEvents).values({
      leadId,
      eventType: "status_update",
      notes,
      actorAdminId: session.adminId,
    });
  }

  return NextResponse.json({ ok: true });
}
