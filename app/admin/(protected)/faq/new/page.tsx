import { asc } from "drizzle-orm";
import type { Metadata } from "next";
import { FaqForm } from "@/components/admin/faq-form";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { services } from "@/lib/db/schema";
import { createFaqAction } from "../actions";

export const metadata: Metadata = { title: "Nouvelle question FAQ — Admin" };

export default async function NewFaqPage() {
  await verifySession();

  const serviceOptions = await db
    .select({ id: services.id, title: services.title })
    .from(services)
    .orderBy(asc(services.sortOrder));

  return (
    <FaqForm
      action={createFaqAction}
      heading="Nouvelle question"
      serviceOptions={serviceOptions}
    />
  );
}
