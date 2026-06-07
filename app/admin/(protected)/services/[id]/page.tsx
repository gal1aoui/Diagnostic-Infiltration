import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceForm } from "@/components/admin/service-form";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { services } from "@/lib/db/schema";
import { updateServiceAction } from "../actions";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return { title: `Service #${id} — Admin` };
}

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await verifySession();
  const { id } = await params;
  const serviceId = Number(id);
  if (!Number.isInteger(serviceId) || serviceId <= 0) notFound();

  const [service] = await db
    .select()
    .from(services)
    .where(eq(services.id, serviceId))
    .limit(1);

  if (!service) notFound();

  return (
    <ServiceForm
      action={updateServiceAction}
      heading={service.title}
      defaults={{
        id: service.id,
        title: service.title,
        slug: service.slug,
        summary: service.summary,
        bodyMarkdown: service.bodyMarkdown,
        seoTitle: service.seoTitle,
        seoDescription: service.seoDescription,
        sortOrder: service.sortOrder,
      }}
    />
  );
}
