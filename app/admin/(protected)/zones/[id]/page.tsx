import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AreaForm } from "@/components/admin/area-form";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { areas } from "@/lib/db/schema";
import { updateAreaAction } from "../actions";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return { title: `Zone #${id} — Admin` };
}

export default async function EditZonePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await verifySession();
  const { id } = await params;
  const areaId = Number(id);
  if (!Number.isInteger(areaId) || areaId <= 0) notFound();

  const [area] = await db
    .select()
    .from(areas)
    .where(eq(areas.id, areaId))
    .limit(1);

  if (!area) notFound();

  return (
    <AreaForm
      action={updateAreaAction}
      heading={area.name}
      defaults={{
        id: area.id,
        name: area.name,
        slug: area.slug,
        canton: area.canton,
        summary: area.summary,
        bodyMarkdown: area.bodyMarkdown,
        seoTitle: area.seoTitle,
        seoDescription: area.seoDescription,
      }}
    />
  );
}
