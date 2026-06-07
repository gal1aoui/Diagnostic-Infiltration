import type { Metadata } from "next";
import { AreaForm } from "@/components/admin/area-form";
import { verifySession } from "@/lib/dal";
import { createAreaAction } from "../actions";

export const metadata: Metadata = { title: "Nouvelle zone — Admin" };

export default async function NewZonePage() {
  await verifySession();
  return <AreaForm action={createAreaAction} heading="Nouvelle zone" />;
}
