import type { Metadata } from "next";
import { TestimonialForm } from "@/components/admin/testimonial-form";
import { verifySession } from "@/lib/dal";
import { createTestimonialAction } from "../actions";

export const metadata: Metadata = { title: "Nouveau témoignage — Admin" };

export default async function NewTestimonialPage() {
  await verifySession();
  return (
    <TestimonialForm
      action={createTestimonialAction}
      heading="Nouveau témoignage"
    />
  );
}
