import "server-only";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { cache } from "react";
import { db } from "@/lib/db";
import { admins } from "@/lib/db/schema";
import { getSession } from "@/lib/session";

export const verifySession = cache(async () => {
  const session = await getSession();

  if (!session?.adminId) {
    redirect("/admin/login");
  }

  return { isAuth: true, adminId: session.adminId, role: session.role };
});

export const getAdminUser = cache(async () => {
  const session = await getSession();
  if (!session?.adminId) return null;

  const rows = await db
    .select({ id: admins.id, email: admins.email, role: admins.role })
    .from(admins)
    .where(eq(admins.id, session.adminId))
    .limit(1);

  return rows[0] ?? null;
});
