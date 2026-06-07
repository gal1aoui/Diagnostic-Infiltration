import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TestimonialForm } from "@/components/admin/testimonial-form";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";
import { testimonials } from "@/lib/db/schema";
import { updateTestimonialAction } from "../actions";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return { title: `Témoignage #${id} — Admin` };
}

export default async function EditTestimonialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await verifySession();
  const { id } = await params;
  const tId = Number(id);
  if (!Number.isInteger(tId) || tId <= 0) notFound();

  const [item] = await db
    .select()
    .from(testimonials)
    .where(eq(testimonials.id, tId))
    .limit(1);

  if (!item) notFound();

  return (
    <TestimonialForm
      action={updateTestimonialAction}
      heading={item.clientName}
      defaults={{
        id: item.id,
        clientName: item.clientName,
        locality: item.locality,
        rating: item.rating,
        quote: item.quote,
        sortOrder: item.sortOrder,
      }}
    />
  );
}
