import { asc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaqForm } from "@/components/admin/faq-form";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { faqItems, services } from "@/lib/db/schema";
import { updateFaqAction } from "../actions";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return { title: `FAQ #${id} — Admin` };
}

export default async function EditFaqPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await verifySession();
  const { id } = await params;
  const faqId = Number(id);
  if (!Number.isInteger(faqId) || faqId <= 0) notFound();

  const [[item], serviceOptions] = await Promise.all([
    db.select().from(faqItems).where(eq(faqItems.id, faqId)).limit(1),
    db
      .select({ id: services.id, title: services.title })
      .from(services)
      .orderBy(asc(services.sortOrder)),
  ]);

  if (!item) notFound();

  return (
    <FaqForm
      action={updateFaqAction}
      heading="Modifier la question"
      serviceOptions={serviceOptions}
      defaults={{
        id: item.id,
        question: item.question,
        answer: item.answer,
        serviceId: item.serviceId,
        sortOrder: item.sortOrder,
      }}
    />
  );
}
