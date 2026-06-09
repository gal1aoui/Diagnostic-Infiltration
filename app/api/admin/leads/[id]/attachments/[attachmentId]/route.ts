import { and, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { leadAttachments } from "@/lib/db/schema";
import { readLeadUpload } from "@/lib/lead-uploads";
import { getSession } from "@/lib/session";

export async function GET(
  _req: Request,
  {
    params,
  }: {
    params: Promise<{ id: string; attachmentId: string }>;
  },
) {
  const session = await getSession();
  if (!session?.adminId) {
    return NextResponse.json(
      { ok: false, error: "UNAUTHORIZED" },
      { status: 401 },
    );
  }

  const { id: leadIdParam, attachmentId: attachmentIdParam } = await params;
  const leadId = Number(leadIdParam);
  const attachmentId = Number(attachmentIdParam);

  if (
    !Number.isInteger(leadId) ||
    !Number.isInteger(attachmentId) ||
    leadId <= 0 ||
    attachmentId <= 0
  ) {
    return NextResponse.json(
      { ok: false, error: "INVALID_ATTACHMENT" },
      { status: 400 },
    );
  }

  const [attachment] = await db
    .select()
    .from(leadAttachments)
    .where(
      and(
        eq(leadAttachments.id, attachmentId),
        eq(leadAttachments.leadId, leadId),
      ),
    )
    .limit(1);

  if (!attachment) {
    return NextResponse.json(
      { ok: false, error: "NOT_FOUND" },
      { status: 404 },
    );
  }

  const { buffer, size } = await readLeadUpload(attachment.storageKey);

  return new Response(buffer, {
    headers: {
      "Content-Disposition": `inline; filename="${attachment.originalFilename.replace(/"/g, "")}"`,
      "Content-Length": String(size),
      "Content-Type": attachment.mimeType,
      "X-Content-Type-Options": "nosniff",
    },
  });
}
