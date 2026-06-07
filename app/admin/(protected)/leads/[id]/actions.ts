"use server";

import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { z } from "zod";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { leadEvents, leads } from "@/lib/db/schema";

const UpdateSchema = z.object({
  leadId: z.coerce.number().int().positive(),
  status: z.enum(["new", "contacted", "in_progress", "closed", "spam"]),
  notes: z.string().trim().max(2000).optional(),
});

export async function updateLeadStatusAction(formData: FormData) {
  const session = await verifySession();

  const parsed = UpdateSchema.safeParse({
    leadId: formData.get("leadId"),
    status: formData.get("status"),
    notes: formData.get("notes") ?? "",
  });

  if (!parsed.success) return;

  const { leadId, status, notes } = parsed.data;

  await db.update(leads).set({ status }).where(eq(leads.id, leadId));

  if (notes) {
    await db.insert(leadEvents).values({
      leadId,
      eventType: "status_update",
      notes,
      actorAdminId: session.adminId,
    });
  }

  redirect(`/admin/leads/${leadId}`);
}
