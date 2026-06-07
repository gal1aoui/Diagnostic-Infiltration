"use server";

import { unlink } from "node:fs/promises";
import { join } from "node:path";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { mediaAssets } from "@/lib/db/schema";

export async function deleteMediaAction(formData: FormData) {
  await verifySession();

  const id = Number(formData.get("id"));
  const storageKey = String(formData.get("storageKey") ?? "");
  if (!Number.isInteger(id) || id <= 0) return;

  // Delete file from disk if it's a local upload
  if (storageKey.startsWith("/uploads/")) {
    try {
      const filePath = join(process.cwd(), "public", storageKey);
      await unlink(filePath);
    } catch {
      // File may already be missing — continue to remove DB record
    }
  }

  await db.delete(mediaAssets).where(eq(mediaAssets.id, id));
  revalidatePath("/admin/media");
}
