import type { Metadata } from "next";
import { ServiceForm } from "@/components/admin/service-form";
import { verifySession } from "@/lib/dal";
import { createServiceAction } from "../actions";

export const metadata: Metadata = { title: "Nouveau service — Admin" };

export default async function NewServicePage() {
  await verifySession();
  return <ServiceForm action={createServiceAction} heading="Nouveau service" />;
}
